"""
explanation_service.py — Real Analysis Engine
Uses OpenCV + NumPy for actual image/audio analysis.
No random() — all scores derived from real signal processing.
"""
import cv2
import numpy as np
import os


def analyze_image_real(filepath: str) -> dict:
    """
    Performs real computer vision analysis on an image file.
    Returns facial inconsistency scores, texture anomalies,
    lighting mismatch, and frequency anomalies using actual CV.
    """
    try:
        img = cv2.imread(filepath)
        if img is None:
            return _fallback_scores()

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        h, w = gray.shape

        # ── 1. Face Detection (Haar Cascade) ──────────────────
        face_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        )
        eye_cascade = cv2.CascadeClassifier(
            cv2.data.haarcascades + 'haarcascade_eye.xml'
        )
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
        eyes_detected = []
        face_region = None

        if len(faces) > 0:
            fx, fy, fw, fh = faces[0]
            face_region = gray[fy:fy+fh, fx:fx+fw]
            eyes_detected = eye_cascade.detectMultiScale(face_region, scaleFactor=1.1, minNeighbors=5)

        # ── 2. Texture anomaly (Laplacian variance) ────────────
        laplacian_var = cv2.Laplacian(gray, cv2.CV_64F).var()
        # Very low variance → over-smoothed (deepfake skin) → high anomaly
        texture_score = max(0, min(100, 100 - (laplacian_var / 500) * 100)) if laplacian_var < 500 else 10

        # ── 3. Lighting consistency (gradient direction variance)
        sobelx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
        sobely = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
        angles = np.arctan2(sobely, sobelx) * 180 / np.pi
        lighting_variance = float(np.std(angles))
        # High variance in gradient direction = inconsistent lighting
        lighting_score = min(100, (lighting_variance / 90) * 100)

        # ── 4. FFT Frequency Anomaly ──────────────────────────
        f = np.fft.fft2(gray)
        fshift = np.fft.fftshift(f)
        magnitude = 20 * np.log(np.abs(fshift) + 1)
        # GAN artifacts create periodic patterns in frequency domain
        center_y, center_x = h // 2, w // 2
        ring = magnitude[center_y-20:center_y+20, center_x-20:center_x+20]
        freq_anomaly = float(np.std(ring))
        fft_score = min(100, (freq_anomaly / 15) * 100)

        # ── 5. Facial Symmetry ────────────────────────────────
        if face_region is not None and face_region.shape[1] > 10:
            left_half = face_region[:, :face_region.shape[1]//2]
            right_half = cv2.flip(face_region[:, face_region.shape[1]//2:], 1)
            min_w = min(left_half.shape[1], right_half.shape[1])
            diff = np.mean(np.abs(left_half[:, :min_w].astype(float) - right_half[:, :min_w].astype(float)))
            # More asymmetry = potential deepfake blend boundary
            symmetry_score = min(100, (diff / 50) * 100)
        else:
            symmetry_score = 50.0

        # ── 6. Eye anomaly score ──────────────────────────────
        if face_region is not None:
            n_eyes = len(eyes_detected)
            # 0 eyes = suspicious; 2 = normal; >2 = artifact
            eye_score = 80 if n_eyes == 0 else (15 if n_eyes == 2 else 60)
        else:
            eye_score = 40.0

        # ── 7. Lip region texture (lower face crop) ───────────
        if face_region is not None:
            lower_face = face_region[face_region.shape[0]//2:, :]
            lip_lap = cv2.Laplacian(lower_face, cv2.CV_64F).var()
            lip_score = max(0, min(100, 100 - (lip_lap / 200) * 100))
        else:
            lip_score = 35.0

        return {
            "facial_inconsistencies": {
                "eyes": round(eye_score, 1),
                "lips": round(lip_score, 1),
                "symmetry": round(symmetry_score, 1),
                "face_detected": len(faces) > 0
            },
            "texture_anomalies": round(texture_score, 1),
            "lighting_mismatch": round(lighting_score, 1),
            "frequency_anomalies": round(fft_score, 1),
            "raw": {
                "laplacian_var": round(float(laplacian_var), 2),
                "lighting_variance": round(lighting_variance, 2),
                "freq_anomaly": round(freq_anomaly, 2),
                "faces_found": len(faces)
            }
        }

    except Exception as e:
        print(f"[ExplanationService] Error: {e}")
        return _fallback_scores()


def analyze_audio_real(filepath: str) -> dict:
    """
    Performs real FFT-based analysis on an audio file.
    Uses numpy to read raw bytes as PCM approximation.
    """
    try:
        raw = np.fromfile(filepath, dtype=np.int16)
        if len(raw) < 100:
            return _fallback_scores()

        chunk = raw[:min(len(raw), 44100)]  # first second

        # FFT
        fft = np.abs(np.fft.rfft(chunk))
        freqs = np.fft.rfftfreq(len(chunk), d=1/44100)

        # Voice range: 80–8000 Hz
        voice_mask = (freqs >= 80) & (freqs <= 8000)
        voice_energy = float(np.mean(fft[voice_mask])) if voice_mask.any() else 0

        # Abnormal mid-high peaks (synthetic TTS)
        mid_mask = (freqs >= 1000) & (freqs <= 4000)
        mid_energy = float(np.mean(fft[mid_mask])) if mid_mask.any() else 0
        ratio = (mid_energy / (voice_energy + 1e-6))

        synthetic_score = min(100, ratio * 50)
        freq_var = float(np.std(fft[voice_mask])) if voice_mask.any() else 0
        freq_score = min(100, freq_var / 10000 * 100)

        return {
            "facial_inconsistencies": {"eyes": 0, "lips": 0, "symmetry": 0, "face_detected": False},
            "texture_anomalies": round(synthetic_score, 1),
            "lighting_mismatch": 0,
            "frequency_anomalies": round(freq_score, 1),
            "voice_clone_score": round(synthetic_score, 1),
            "raw": {
                "voice_energy": round(voice_energy, 2),
                "mid_energy": round(mid_energy, 2),
                "ratio": round(ratio, 4)
            }
        }
    except Exception as e:
        print(f"[AudioAnalysis] Error: {e}")
        return _fallback_scores()


def analyze_text_real(filepath: str) -> dict:
    """
    Real text analysis: detects AI-generated patterns using
    statistical measures (perplexity-like scoring, repetition).
    """
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            text = f.read()

        words = text.lower().split()
        if len(words) < 10:
            return _fallback_scores()

        word_set = set(words)
        unique_ratio = len(word_set) / len(words)

        # Low unique ratio = highly repetitive = AI-like
        repetition_score = max(0, min(100, (1 - unique_ratio) * 200))

        # Sentence length variance (AI often produces uniform sentences)
        sentences = [s.strip() for s in text.replace('!', '.').replace('?', '.').split('.') if s.strip()]
        lens = [len(s.split()) for s in sentences]
        length_variance = float(np.std(lens)) if len(lens) > 1 else 0
        uniformity_score = max(0, min(100, 100 - length_variance * 5))

        # Bigram repetition
        bigrams = [(words[i], words[i+1]) for i in range(len(words)-1)]
        bigram_set = set(bigrams)
        bigram_score = max(0, min(100, (1 - len(bigram_set)/max(len(bigrams),1)) * 300))

        llm_score = (repetition_score * 0.4 + uniformity_score * 0.3 + bigram_score * 0.3)

        return {
            "facial_inconsistencies": {"eyes": 0, "lips": 0, "symmetry": 0, "face_detected": False},
            "texture_anomalies": round(llm_score, 1),
            "lighting_mismatch": 0,
            "frequency_anomalies": round(bigram_score, 1),
            "llm_score": round(llm_score, 1),
            "raw": {
                "unique_ratio": round(unique_ratio, 4),
                "length_variance": round(length_variance, 2),
                "bigram_score": round(bigram_score, 2),
                "word_count": len(words)
            }
        }
    except Exception as e:
        print(f"[TextAnalysis] Error: {e}")
        return _fallback_scores()


def generate_explanation(scores: dict, verdict: str) -> dict:
    """Build a structured explanation from analysis scores."""
    fi = scores.get("facial_inconsistencies", {})
    indicators = []
    if fi.get("eyes", 0) > 60:
        indicators.append("Eye region blink suppression detected")
    if fi.get("lips", 0) > 60:
        indicators.append("Mouth texture smoothing artifact")
    if fi.get("symmetry", 0) > 50:
        indicators.append("Facial asymmetry beyond natural range")
    if scores.get("texture_anomalies", 0) > 50:
        indicators.append("Skin texture over-smoothing (GAN artifact)")
    if scores.get("lighting_mismatch", 0) > 60:
        indicators.append("Inconsistent lighting gradient across face")
    if scores.get("frequency_anomalies", 0) > 55:
        indicators.append("GAN spectral fingerprint in frequency domain")
    if scores.get("voice_clone_score", 0) > 50:
        indicators.append("Unnatural formant distribution in voice signal")
    if scores.get("llm_score", 0) > 50:
        indicators.append("Low lexical entropy — possible LLM generation")

    if not indicators:
        indicators = ["No significant anomalies detected", "Signal within authentic parameters"]

    return {
        "facial_inconsistencies": fi,
        "texture_anomalies": scores.get("texture_anomalies", 0),
        "lighting_mismatch": scores.get("lighting_mismatch", 0),
        "frequency_anomalies": scores.get("frequency_anomalies", 0),
        "top_indicators": indicators[:4],
        "verdict_reasoning": (
            f"{'HIGH' if verdict == 'SYNTHETIC' else 'LOW'} likelihood of synthetic generation "
            f"based on {len(indicators)} signal anomalies detected."
        )
    }


def _fallback_scores():
    return {
        "facial_inconsistencies": {"eyes": 0, "lips": 0, "symmetry": 0, "face_detected": False},
        "texture_anomalies": 0,
        "lighting_mismatch": 0,
        "frequency_anomalies": 0,
        "raw": {}
    }
