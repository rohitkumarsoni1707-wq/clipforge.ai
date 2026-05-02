#!/usr/bin/env python3
"""
Scene detection script using PySceneDetect.
Usage: python detect_scenes.py <video_path>
Output: JSON with scene boundary timestamps.
"""
import sys
import json
import os

def detect_scenes(video_path):
    try:
        from scenedetect import detect, ContentDetector
        
        scene_list = detect(video_path, ContentDetector(threshold=27.0))
        
        scenes = []
        for scene in scene_list:
            scenes.append(round(scene[0].get_seconds(), 3))
        
        output = {
            "scenes": scenes,
            "count": len(scenes),
        }
        print(json.dumps(output))
        
    except ImportError:
        # Fallback: use simple approach with OpenCV
        try:
            import cv2
            import numpy as np
            
            cap = cv2.VideoCapture(video_path)
            fps = cap.get(cv2.CAP_PROP_FPS) or 30
            scenes = []
            prev_frame = None
            frame_idx = 0
            
            while True:
                ret, frame = cap.read()
                if not ret:
                    break
                
                # Sample every 15 frames
                if frame_idx % 15 == 0:
                    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
                    small = cv2.resize(gray, (160, 90))
                    
                    if prev_frame is not None:
                        diff = np.mean(np.abs(small.astype(float) - prev_frame.astype(float)))
                        if diff > 30:
                            timestamp = frame_idx / fps
                            scenes.append(round(timestamp, 3))
                    
                    prev_frame = small
                frame_idx += 1
            
            cap.release()
            
            output = {
                "scenes": scenes,
                "count": len(scenes),
                "method": "opencv_fallback",
            }
            print(json.dumps(output))
            
        except ImportError:
            print(json.dumps({
                "error": "Neither PySceneDetect nor OpenCV available",
                "scenes": [],
                "count": 0,
            }))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python detect_scenes.py <video_path>"}))
        sys.exit(1)
    
    video_path = sys.argv[1]
    
    if not os.path.exists(video_path):
        print(json.dumps({"error": f"File not found: {video_path}"}))
        sys.exit(1)
    
    detect_scenes(video_path)
