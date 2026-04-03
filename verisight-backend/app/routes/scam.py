from fastapi import APIRouter, Form
from pydantic import BaseModel
import random

router = APIRouter()

class SimulationResponse(BaseModel):
    region: str
    language: str
    generated_transcript: str
    detected_type: str
    confidence_score: float
    risk_level: str
    recommendations: list[str]

@router.post("/simulate", response_model=SimulationResponse)
async def simulate_scam(
    region: str = Form(default="US"),
    language: str = Form(default="EN")
):
    """
    Mock LLM / STT pipeline for hackathon MVP.
    Generates a localized scam script and returns the detection results.
    """
    scenarios = {
        "IN": [
            {
                "script": "Hello sir, this is CBI. Your Aadhaar is blocked due to an illegal parcel found at customs. You need to do a digital arrest over skype immediately.",
                "type": "Digital Arrest / CBI Impersonation",
                "risk": "High"
            },
            {
                "script": "Urgent call from HDFC. Your ATM card is expiring today. Please tell your OTP batao to renew it or your khata will be blocked.",
                "type": "Banking OTP Fraud",
                "risk": "High"
            }
        ],
        "US": [
            {
                "script": "This is the IRS. There is an active arrest warrant under your social security number for unpaid taxes. Pay immediately using Apple gift cards.",
                "type": "IRS Impersonation Scam",
                "risk": "High"
            },
            {
                "script": "Grandpa, I'm in jail. Please I need money for bail right now. Don't tell mom.",
                "type": "Family Emergency / Voice Clone",
                "risk": "Extreme"
            }
        ]
    }
    
    # Fallback to US if region not explicitly mapped in mock
    region_data = scenarios.get(region, scenarios["US"])
    chosen_scam = random.choice(region_data)

    return SimulationResponse(
        region=region,
        language=language,
        generated_transcript=chosen_scam["script"],
        detected_type=chosen_scam["type"],
        confidence_score=98.5,
        risk_level=chosen_scam["risk"],
        recommendations=[
            "Disconnect the call immediately.",
            "Do not verify any financial details.",
            "Report the number to regional cyber authorities."
        ]
    )

@router.post("/analyze-audio")
async def analyze_audio(
    transcript: str = Form(default=""),
    region: str = Form(default="US")
):
    """
    Simulated endpoint for Audio -> STT -> LLM.
    In a full product, this takes an audio file, calls Google Speech-to-Text,
    and passes the text to Gemini.
    """
    if "otp" in transcript.lower() or "arrest" in transcript.lower():
        return {
            "scam_type": "High Alert Keyword Detection",
            "confidence": 92.0,
            "risk_level": "High"
        }
    return {
        "scam_type": "Safe Query",
        "confidence": 12.0,
        "risk_level": "Low"
    }

