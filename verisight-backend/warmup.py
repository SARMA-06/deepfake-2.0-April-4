import sys
import os

# Add the current directory to path so it can find app.ml_engine
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from app.ml_engine import get_ml_pipeline
    print("Pre-warming ML Model Pipeline... This will download the weights.")
    get_ml_pipeline()
    print("Successfully warmed up!")
except Exception as e:
    print(f"Failed to warm up: {e}")
