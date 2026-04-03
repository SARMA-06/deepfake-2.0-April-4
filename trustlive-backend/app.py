from flask import Flask, jsonify, request, Response
from flask_cors import CORS
import time
import random
import threading

app = Flask(__name__)
CORS(app)

# Mocked state for our incident orchestrator
state = {
    "trust_score": 100,
    "active_incidents": [],
    "recent_logs": []
}

def soar_orchestrator_loop():
    """Background thread to handle SOAR logic and simulate incoming war propaganda."""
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
        # Simulate an incident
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
        
        # Containment simulation (SOAR Phase)
        time.sleep(2)
        state["recent_logs"].insert(0, f"[{new_incident['id']}] SOAR Playbook Triggered: Isolating nodes...")
        time.sleep(2)
        new_incident["status"] = "CONTAINED"
        state["recent_logs"].insert(0, f"[{new_incident['id']}] Incident successfully CONTAINED.")
        
        # Keep logs limited
        if len(state["recent_logs"]) > 20:
            state["recent_logs"] = state["recent_logs"][:20]
        if len(state["active_incidents"]) > 10:
            state["active_incidents"] = state["active_incidents"][:10]

# Start SOAR background loop
threading.Thread(target=soar_orchestrator_loop, daemon=True).start()

@app.route("/api/v1/system/status", methods=["GET"])
def get_system_status():
    global state
    return jsonify({
        "status": "online",
        "trust_score": max(0, 100 - len([i for i in state["active_incidents"] if i["status"] == "DETECTED"]) * 10),
        "active_incidents": len(state["active_incidents"]),
        "logs": state["recent_logs"][:10]
    })

@app.route("/api/v1/incidents", methods=["GET"])
def get_incidents():
    global state
    return jsonify({"incidents": state["active_incidents"]})

@app.route("/api/v1/scan", methods=["POST"])
def scan_media():
    """Endpoint for on-demand media verification."""
    data = request.json
    # Simulate processing time
    time.sleep(1.5)
    return jsonify({
        "verdict": "SYNTHETIC" if random.random() > 0.5 else "AUTHENTIC",
        "confidence": round(random.uniform(70, 99.9), 2),
        "indicators": [
            "Facial artifact mismatch",
            "Audio frequency anomalies"
        ]
    })

@app.route("/api/v1/analyze_file", methods=["POST"])
def analyze_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    filename = file.filename
    # Simulate an intense AI deep scanning process
    time.sleep(2.5)
    
    # Determine mock risk based on file extension to make it act smartly
    verdict = "SYNTHETIC" if random.random() > 0.4 else "AUTHENTIC"
    conf = round(random.uniform(85, 99), 1)
    
    return jsonify({
        "filename": filename,
        "verdict": verdict,
        "confidence": conf,
        "details": f"Analyzed binary structure of {filename}. Detected {verdict.lower()} signatures."
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
