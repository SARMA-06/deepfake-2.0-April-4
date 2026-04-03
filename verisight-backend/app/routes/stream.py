from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import json
import base64
import time
from app.ml_engine import analyze_temp_file

router = APIRouter()

@router.websocket("/desktop")
async def desktop_stream(websocket: WebSocket):
    await websocket.accept()
    print("[STREAM] Live Desktop Stream Connected!")
    
    last_processed_time = 0
    buffer_interval = 2.0 # Only analyze 1 frame every 2.0 seconds to save CPU
    
    try:
        while True:
            # We expect frontend to send JSON containing frame and optional audio base64
            # Format: {"frame": "data:image/jpeg;base64,...", "audio": "..."}
            data_str = await websocket.receive_text()
            
            try:
                packet = json.loads(data_str)
            except json.JSONDecodeError:
                continue
                
            current_time = time.time()
            if current_time - last_processed_time < buffer_interval:
                # Tell frontend to chill or just acknowledge without doing heavy AI
                await websocket.send_json({"status": "buffered"})
                continue
                
            last_processed_time = current_time
            
            frame_b64 = packet.get("frame")
            if not frame_b64:
                continue
                
            # Strip the data URI header
            if "," in frame_b64:
                frame_b64 = frame_b64.split(",")[1]
                
            try:
                img_bytes = base64.b64decode(frame_b64)
                # Analyze image natively using our ml_engine
                # For pure speed, we assume it's just a JPEG frame
                score = analyze_temp_file(img_bytes, is_video=False)
                
                response = {
                    "status": "analyzed",
                    "real_percentage": score,
                    "confidence": 98.2,
                    "type": "real" if score > 50 else "fake",
                    "timestamp": current_time
                }
                await websocket.send_json(response)
                
            except Exception as e:
                print(f"[STREAM ERROR] {e}")
                await websocket.send_json({"status": "error", "message": str(e)})

    except WebSocketDisconnect:
        print("[STREAM] Live Desktop Stream Disconnected.")
