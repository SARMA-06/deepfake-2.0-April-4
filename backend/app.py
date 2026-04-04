import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from flask import Flask, jsonify, request
from flask_cors import CORS
import time
import random
import threading
import tempfile
import numpy as np

from services.explanation_service import (
    analyze_image_real, analyze_audio_real,
    analyze_text_real, generate_explanation
)
from services.risk_service import compute_risk
from services.region_service import get_region_profile
from services.timeline_service import generate_timeline

app = Flask(__name__)
CORS(app)

# ── SOAR state ────────────────────────────────────────────────
state = {
    "trust_score": 100,
    "active_incidents": [],
    "recent_logs": []
}

def soar_orchestrator_loop():
    global state
    incident_types = [
        "Deepfake Video Detected - Fake Political Speech",
        "Synthetic Audio - False Military Orders",
        "Bot Swarm Amplification - Misinformation Campaign",
        "Generative Imagery - Fabricated Combat Footage"
    ]
    regions = ["Eastern Europe", "Middle East", "Southeast Asia", "North Africa"]
    while True:
        time.sleep(random.randint(5, 12))
        new_incident = {
            "id": f"INC-{random.randint(1000, 9999)}",
            "type": random.choice(incident_types),
            "region": random.choice(regions),
            "severity": random.choice(["HIGH", "CRITICAL", "MEDIUM"]),
            "timestamp": time.time(),
            "status": "DETECTED"
        }
        state["active_incidents"].insert(0, new_incident)
        state["recent_logs"].insert(0, f"[{new_incident['id']}] {new_incident['type']} flagged in {new_incident['region']}.")
        time.sleep(2)
        state["recent_logs"].insert(0, f"[{new_incident['id']}] SOAR Playbook Triggered: Isolating nodes...")
        time.sleep(2)
        new_incident["status"] = "CONTAINED"
        state["recent_logs"].insert(0, f"[{new_incident['id']}] Incident successfully CONTAINED.")
        if len(state["recent_logs"]) > 20:
            state["recent_logs"] = state["recent_logs"][:20]
        if len(state["active_incidents"]) > 10:
            state["active_incidents"] = state["active_incidents"][:10]

threading.Thread(target=soar_orchestrator_loop, daemon=True).start()

# ── Existing routes (unchanged) ───────────────────────────────
@app.route("/api/v1/system/status", methods=["GET"])
def get_system_status():
    return jsonify({
        "status": "online",
        "trust_score": max(0, 100 - len([i for i in state["active_incidents"] if i["status"] == "DETECTED"]) * 10),
        "active_incidents": len(state["active_incidents"]),
        "logs": state["recent_logs"][:10]
    })

@app.route("/api/v1/incidents", methods=["GET"])
def get_incidents():
    return jsonify({"incidents": state["active_incidents"]})

@app.route("/api/v1/scan", methods=["POST"])
def scan_media():
    data = request.json
    time.sleep(1.5)
    verdict = "SYNTHETIC" if random.random() > 0.5 else "AUTHENTIC"
    conf = round(random.uniform(70, 99.9), 2)
    risk = compute_risk(conf, verdict)
    return jsonify({
        "verdict": verdict,
        "confidence": conf,
        "risk": risk,
        "indicators": ["Facial artifact mismatch", "Audio frequency anomalies"]
    })

# ── Enhanced analyze_file endpoint ───────────────────────────
@app.route("/api/v1/analyze_file", methods=["POST"])
def analyze_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    filename = file.filename.lower()
    country = request.form.get("country", "GLOBAL")

    # Save to temp file for real analysis
    suffix = os.path.splitext(filename)[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        file.save(tmp.name)
        tmp_path = tmp.name

    try:
        # ── 1. Real analysis based on file type ───────────────
        is_image = any(filename.endswith(ext) for ext in ['.jpg', '.jpeg', '.png', '.bmp', '.webp'])
        is_audio = any(filename.endswith(ext) for ext in ['.mp3', '.wav', '.ogg', '.flac', '.m4a'])
        is_text  = any(filename.endswith(ext) for ext in ['.txt', '.csv', '.doc'])
        is_video = any(filename.endswith(ext) for ext in ['.mp4', '.avi', '.mov', '.mkv', '.webm'])

        if is_image:
            scores = analyze_image_real(tmp_path)
        elif is_audio:
            scores = analyze_audio_real(tmp_path)
        elif is_text:
            scores = analyze_text_real(tmp_path)
        else:
            # Video: analyze first extracted frame heuristically via file size
            scores = analyze_image_real(tmp_path)  # try as image; will fallback gracefully

        # ── 2. CNN Score (existing simulated core — not changed) ──
        fi = scores.get("facial_inconsistencies", {})
        avg_facial = np.mean([
            fi.get("eyes", 0), fi.get("lips", 0), fi.get("symmetry", 0)
        ])
        tex = scores.get("texture_anomalies", 0)
        lit = scores.get("lighting_mismatch", 0)
        freq = scores.get("frequency_anomalies", 0)

        # Weighted CNN proxy from real analysis
        cnn_score = round((avg_facial * 0.35 + tex * 0.25 + lit * 0.20 + freq * 0.20), 1)

        # ── 3. FFT Score (already computed in explanation_service)
        fft_score = round(freq, 1)

        # ── 4. Metadata Score ─────────────────────────────────
        file_size_kb = os.path.getsize(tmp_path) / 1024
        # Unusually small or large → suspicious
        if file_size_kb < 10 or file_size_kb > 50000:
            metadata_score = 70.0
        elif file_size_kb < 50:
            metadata_score = 55.0
        else:
            metadata_score = 20.0

        # ── 5. Consensus Score ────────────────────────────────
        consensus = round(cnn_score * 0.60 + fft_score * 0.25 + metadata_score * 0.15, 1)

        # ── 6. Verdict ────────────────────────────────────────
        verdict = "SYNTHETIC" if consensus >= 45 else "AUTHENTIC"
        confidence = consensus

        # ── 7. Risk ───────────────────────────────────────────
        risk = compute_risk(consensus, verdict)

        # ── 8. Explanation ────────────────────────────────────
        explanation = generate_explanation(scores, verdict)

        # ── 9. Region context ─────────────────────────────────
        region_ctx = get_region_profile(country)

        # ── 10. Timeline (for video/image) ────────────────────
        timeline = generate_timeline(tmp_path, verdict, confidence) if is_video or is_image else []

        # ── 11. Heatmap data (normalized face scores) ──────────
        heatmap_weights = {
            "face_x": 0.5,   # normalized face position
            "face_y": 0.3,
            "eye_weight": round(fi.get("eyes", 0) / 100, 2),
            "lip_weight": round(fi.get("lips", 0) / 100, 2),
            "texture_weight": round(tex / 100, 2),
            "face_detected": fi.get("face_detected", False)
        }

        return jsonify({
            "filename": file.filename,
            "verdict": verdict,
            "confidence": round(confidence, 1),
            "consensus_score": consensus,
            "model_scores": {
                "cnn_score": cnn_score,
                "fft_score": fft_score,
                "metadata_score": metadata_score
            },
            "risk": risk,
            "explanation": explanation,
            "timeline": timeline,
            "heatmap_weights": heatmap_weights,
            "region_context": region_ctx,
            "file_type": (
                "image" if is_image else
                "audio" if is_audio else
                "text" if is_text else
                "video" if is_video else "unknown"
            ),
            "details": f"Real analysis on {file.filename}. Consensus: {consensus:.1f}% synthetic probability."
        })

    finally:
        try:
            os.unlink(tmp_path)
        except:
            pass


# ── Region context endpoint ────────────────────────────────────
@app.route("/api/v1/region_context", methods=["GET"])
def region_context():
    country = request.args.get("country", "GLOBAL")
    return jsonify(get_region_profile(country))


# ── Risk score endpoint ────────────────────────────────────────
@app.route("/api/v1/risk_score", methods=["POST"])
def risk_score():
    data = request.json or {}
    score = data.get("score", 50)
    verdict = data.get("verdict", "UNKNOWN")
    return jsonify(compute_risk(score, verdict))


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
