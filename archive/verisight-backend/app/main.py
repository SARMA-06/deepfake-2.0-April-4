from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import universal, stream, scam
import os
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="TruthScan Command Center", description="AI Deepfake Prevention & Detection", version="2.0.0")

# CORS config
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Unified Blue Team / Yellow Team Endpoints
app.include_router(universal.router, prefix="/api/analyze", tags=["Blue Team Universal Scan"])
app.include_router(stream.router, prefix="/api/stream", tags=["Yellow Team Live Desk Scan"])
app.include_router(scam.router, prefix="/api/scam", tags=["Scam Simulation & NLP"])

# Ensure reports directory exists and mount it for static serving
os.makedirs("reports", exist_ok=True)
app.mount("/reports", StaticFiles(directory="reports"), name="reports")

@app.get("/")
def read_root():
    return {"message": "Welcome to TruthScan Command Engine. System online."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
