import sys
import os
import cv2
import numpy as np

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from app.ml_engine import analyze_facial_authenticity
from PIL import Image

try:
    print("--- REALITY LENS DIAGNOSTICS ---")
    print("1. Generating Synthetic Test Image Matrix...")
    # Create a dummy noisy image to act as a fake pixel matrix
    noise = np.random.randint(0, 255, (224, 224, 3), dtype=np.uint8)
    img = Image.fromarray(noise)
    
    print("2. Firing ML Engine...")
    score = analyze_facial_authenticity(img)
    print(f"-> SUCCESS. AI Return Score: {score}% REAL")
    
    print("--- ALL SYSTEMS OPERATIONAL ---")
except Exception as e:
    print(f"CRITICAL ML FAILURE: {e}")
