#!/usr/bin/env python3
"""
Transcription script using faster-whisper.
Usage: python transcribe.py <video_path> [model_size]
Output: JSON with text, segments, and word-level timestamps.
"""
import sys
import json
import os

def transcribe(video_path, model_size="base"):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        # Fallback: try regular whisper
        try:
            import whisper
            model = whisper.load_model(model_size)
            result = model.transcribe(video_path, word_timestamps=True)
            
            words = []
            for segment in result.get("segments", []):
                for word_info in segment.get("words", []):
                    words.append({
                        "word": word_info["word"].strip(),
                        "start": round(word_info["start"], 3),
                        "end": round(word_info["end"], 3),
                    })
            
            output = {
                "text": result.get("text", ""),
                "segments": [
                    {
                        "start": s["start"],
                        "end": s["end"],
                        "text": s["text"],
                    }
                    for s in result.get("segments", [])
                ],
                "words": words,
            }
            print(json.dumps(output))
            return
        except ImportError:
            print(json.dumps({
                "error": "Neither faster-whisper nor whisper is installed",
                "text": "",
                "segments": [],
                "words": [],
            }))
            return

    # Use faster-whisper
    model = WhisperModel(model_size, device="cpu", compute_type="int8")
    segments_gen, info = model.transcribe(video_path, word_timestamps=True)
    
    full_text = ""
    segments = []
    words = []
    
    for segment in segments_gen:
        full_text += segment.text + " "
        segments.append({
            "start": round(segment.start, 3),
            "end": round(segment.end, 3),
            "text": segment.text.strip(),
        })
        if segment.words:
            for word_info in segment.words:
                words.append({
                    "word": word_info.word.strip(),
                    "start": round(word_info.start, 3),
                    "end": round(word_info.end, 3),
                })
    
    output = {
        "text": full_text.strip(),
        "segments": segments,
        "words": words,
        "language": info.language if info else "unknown",
        "duration": info.duration if info else 0,
    }
    
    print(json.dumps(output))

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python transcribe.py <video_path> [model_size]"}))
        sys.exit(1)
    
    video_path = sys.argv[1]
    model_size = sys.argv[2] if len(sys.argv) > 2 else "base"
    
    if not os.path.exists(video_path):
        print(json.dumps({"error": f"File not found: {video_path}"}))
        sys.exit(1)
    
    transcribe(video_path, model_size)
