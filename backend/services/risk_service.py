"""risk_service.py — Authenticity Risk Scoring System"""


def compute_risk(consensus_score: float, verdict: str) -> dict:
    """
    Maps a consensus detection score to a risk level,
    human-readable confidence, and an actionable recommendation.
    """
    score = float(consensus_score)

    if score < 35:
        level = "LOW"
        color = "emerald"
        recommendation = "Safe to trust"
        description = "Signal analysis shows no significant synthetic indicators."
    elif score < 68:
        level = "MEDIUM"
        color = "amber"
        recommendation = "Needs verification"
        description = "Moderate anomalies detected. Independent source verification advised."
    else:
        level = "HIGH"
        color = "rose"
        recommendation = "Potential threat"
        description = "Strong synthetic signatures present. Treat as manipulated content."

    return {
        "level": level,
        "color": color,
        "score": round(score, 1),
        "confidence_pct": round(score, 1),
        "recommendation": recommendation,
        "description": description,
        "verdict": verdict
    }
