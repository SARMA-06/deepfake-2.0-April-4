import json
import os

PROFILES_PATH = os.path.join(os.path.dirname(__file__), "threat_profiles.json")

def load_threat_profiles():
    try:
        with open(PROFILES_PATH, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"[CONTEXT ENGINE] Failed to load threat profiles: {e}")
        return {}

def analyze_context(base_score, text_content, region_code, mime_type):
    """
    base_score is the raw confidence from ML: 0 = Fake, 100 = Real
    If the context engine finds local threat vectors (keywords + modality match),
    it pulls the 'real' score downward to boost the 'fake' confidence.
    """
    profiles = load_threat_profiles()
    text_lower = (text_content or "").lower()
    
    # Identify basic modality
    modality = "unknown"
    if mime_type:
        if "audio" in mime_type:
            modality = "audio"
        elif "video" in mime_type:
            modality = "video"
        elif "text" in mime_type or "pdf" in mime_type or "document" in mime_type:
            modality = "text"

    if region_code not in profiles:
        return {
            "adjusted_score": base_score, 
            "context_warning": None, 
            "threat_type": None,
            "risk_level": "Medium" if base_score < 50 else "Low"
        }
        
    region_data = profiles[region_code]
    active_threat = None
    
    # Sort threats or just take the first matching one
    max_multiplier = 1.0
    for threat in region_data.get("threats", []):
        if modality not in threat.get("modalities", []) and modality != "unknown":
            continue
            
        # Count keyword matches
        matches = [kw for kw in threat.get("keywords", []) if kw in text_lower]
        if len(matches) > 0:
            if threat["fake_multiplier"] > max_multiplier:
                max_multiplier = threat["fake_multiplier"]
                active_threat = threat
                
    if active_threat:
        # Pull Down the Real Percentage (boosting fake likelihood)
        # e.g. base_score 60 (Lean Real), multiplier 1.4 -> fake score becomes (100-60)*1.4 = 56
        # wait, if base_score is the real percentage:
        fake_score = 100.0 - base_score
        adjusted_fake = min(99.0, fake_score * max_multiplier)
        
        # Adding a bit of contextual "pull" where inconclusive (around 50-60) is pulled down hard if keywords match
        if 40 <= base_score <= 70:
             adjusted_fake = min(98.5, max(85.0, adjusted_fake * 1.2)) # Push to high fake
             
        adjusted_score = 100.0 - adjusted_fake
        
        # Determine Risk Level
        risk_level = "High" if adjusted_score < 40 else ("Medium" if adjusted_score < 70 else "Low")
        
        return {
            "adjusted_score": adjusted_score,
            "context_warning": active_threat.get("advice", "Malicious context detected."),
            "threat_type": active_threat.get("type", "Unknown Scam"),
            "risk_level": risk_level
        }
        
    return {
        "adjusted_score": base_score,
        "context_warning": None,
        "threat_type": None,
        "risk_level": "Medium" if base_score < 50 else "Low"
    }

