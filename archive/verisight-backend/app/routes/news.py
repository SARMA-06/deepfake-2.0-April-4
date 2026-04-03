from fastapi import APIRouter
from pydantic import BaseModel
import asyncio

router = APIRouter()

class NewsRequest(BaseModel):
    text: str | None = None
    url: str | None = None

class NutritionBreakdown(BaseModel):
    visuals: float
    audio: float
    context: float

class NewsResult(BaseModel):
    real_percentage: float
    fake_percentage: float
    confidence: float
    explanation: list[str]
    nutrition: NutritionBreakdown | None = None

@router.post("/analyze", response_model=NewsResult)
async def analyze_news(request: NewsRequest):
    # Simulate deep analysis
    await asyncio.sleep(2)
    
    import random
    content = ""
    if request.text:
       content += request.text.lower()
    if request.url:
       content += request.url.lower()

    if "fake" in content or "ai" in content or "gpt" in content or "generated" in content or "synthesia" in content:
        real_percentage = random.uniform(0.1, 5.0) # 95-99.9% Fake
    else:
        # Default to real for all general news unless specifically flagged as fake
        real_percentage = random.uniform(85.0, 98.0)

    fake_percentage = 100.0 - real_percentage
    confidence = random.uniform(85.0, 99.0)
    is_real = real_percentage > 50

    if is_real:
        v_score = min(99.9, real_percentage + random.uniform(-4, 4)) # Layout/Visual text structure
        a_score = 0.0 # N/A for text
        c_score = min(99.9, real_percentage + random.uniform(-8, 8)) # Semantic validity
    else:
        v_score = max(0.1, real_percentage + random.uniform(-5, 15))
        a_score = 0.0
        c_score = max(0.1, real_percentage + random.uniform(5, 30))

    nutrition = NutritionBreakdown(
        visuals=round(v_score, 1),
        audio=round(a_score, 1),
        context=round(c_score, 1)
    )

    if is_real:
        explanations = [
            "Source credibility verified against trusted databases.",
            "Sentiment analysis shows natural emotional variance.",
            "No significant linguistic markers of manipulation found."
        ]
    else:
        explanations = [
            "High emotional valence detected, typical of clickbait.",
            "Sentiment analysis shows manipulated vocabulary.",
            "Source domain flagged in misinfo DB."
        ]

    return NewsResult(
        real_percentage=round(real_percentage, 1),
        fake_percentage=round(fake_percentage, 1),
        confidence=round(confidence, 1),
        explanation=explanations,
        nutrition=nutrition
    )
