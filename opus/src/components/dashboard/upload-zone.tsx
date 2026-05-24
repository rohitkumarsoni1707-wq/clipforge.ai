"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Upload, Link2, FileVideo, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type UploadState = "idle" | "dragging" | "uploading" | "processing" | "complete" | "error";

export function UploadZone() {
  const router = useRouter();
  const [state, setState] = useState<UploadState>("idle");
  const [progress, setProgress] = useState(0);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const pendingUrl = localStorage.getItem("pendingYoutubeUrl");
      if (pendingUrl) {
        localStorage.removeItem("pendingYoutubeUrl");
        setYoutubeUrl(pendingUrl);
        setState("processing");
        setError("");
        setFileName(pendingUrl);
        setProgress(20);

        fetch("/api/videos/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "youtube",
            youtubeUrl: pendingUrl,
          }),
        })
          .then(async (res) => {
            if (!res.ok) {
              const errData = await res.json();
              throw new Error(errData.error || "Failed to auto-import YouTube video.");
            }
            setProgress(100);
            setState("complete");
            router.refresh();
          })
          .catch((err) => {
            setError(err.message || "Failed to auto-import YouTube video.");
            setState("error");
          });
      }
    }
  }, [router]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setState("idle");
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleFile = async (file: File) => {
    const validTypes = ["video/mp4", "video/quicktime", "video/webm", "video/x-msvideo"];
    if (!validTypes.includes(file.type)) {
      setError("Unsupported file type. Please upload MP4, MOV, WEBM, or AVI.");
      setState("error");
      return;
    }
    setFileName(file.name);
    setState("uploading");
    setError("");
    setProgress(0);

    try {
      // 1. Get presigned upload URL from Next.js backend API
      const res = await fetch("/api/videos/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "upload",
          filename: file.name,
          contentType: file.type,
          fileSize: file.size,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to initiate upload.");
      }

      const { data } = await res.json();
      const { uploadUrl } = data;

      // 2. Upload file directly to S3/R2 via pre-signed URL using XMLHttpRequest for progress
      const xhr = new XMLHttpRequest();
      xhr.open("PUT", uploadUrl, true);
      xhr.setRequestHeader("Content-Type", file.type);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percentComplete = (event.loaded / event.total) * 100;
          setProgress(percentComplete);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          setState("complete");
          router.refresh(); // Dynamically update dashboard records
        } else {
          setError(`Upload failed with status code ${xhr.status}.`);
          setState("error");
        }
      };

      xhr.onerror = () => {
        setError("Network error occurred during upload.");
        setState("error");
      };

      xhr.send(file);
    } catch (err: any) {
      setError(err.message || "Failed to upload video.");
      setState("error");
    }
  };

  const handleYouTubeSubmit = async () => {
    if (!youtubeUrl.includes("youtube.com") && !youtubeUrl.includes("youtu.be")) {
      setError("Please enter a valid YouTube URL.");
      setState("error");
      return;
    }
    setState("processing");
    setError("");
    setFileName(youtubeUrl);
    setProgress(20);

    try {
      const res = await fetch("/api/videos/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "youtube",
          youtubeUrl,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to import YouTube video.");
      }

      setProgress(100);
      setState("complete");
      router.refresh(); // Dynamically update dashboard records
    } catch (err: any) {
      setError(err.message || "Failed to import YouTube video.");
      setState("error");
    }
  };

  const reset = () => {
    setState("idle");
    setProgress(0);
    setYoutubeUrl("");
    setFileName("");
    setError("");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-text-primary">Upload New Video</h3>

      {/* Drop zone */}
      <div
        id="upload-drop-zone"
        onDragOver={(e) => { e.preventDefault(); setState("dragging"); }}
        onDragLeave={() => setState("idle")}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-2xl transition-all duration-300",
          state === "dragging" && "border-primary bg-primary-muted scale-[1.01]",
          state === "idle" && "border-border hover:border-primary/40 hover:bg-surface-hover/50",
          state === "uploading" && "border-primary/50 bg-primary-muted",
          state === "processing" && "border-accent/50 bg-accent-muted",
          state === "complete" && "border-success/50 bg-success-muted",
          state === "error" && "border-error/50 bg-error-muted"
        )}
      >
        <input
          ref={fileRef}
          type="file"
          accept="video/mp4,video/quicktime,video/webm,video/x-msvideo"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          id="file-upload-input"
          aria-label="Upload video file"
        />

        <AnimatePresence mode="wait">
          {state === "idle" || state === "dragging" ? (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-10 flex flex-col items-center gap-4"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center transition-all",
                state === "dragging" ? "bg-primary shadow-glow" : "bg-surface-hover"
              )}>
                <Upload className={cn("w-7 h-7 transition-colors", state === "dragging" ? "text-white" : "text-text-muted")} />
              </div>
              <div className="text-center">
                <p className="text-text-primary font-medium mb-1">
                  {state === "dragging" ? "Drop it here!" : "Drag & drop your video here"}
                </p>
                <p className="text-sm text-text-muted">or</p>
              </div>
              <Button
                variant="primary"
                onClick={() => fileRef.current?.click()}
                id="upload-browse-btn"
              >
                <FileVideo className="w-4 h-4 mr-2" /> Browse Files
              </Button>
              <p className="text-xs text-text-muted">MP4, MOV, WEBM, AVI — up to 10 GB</p>
            </motion.div>
          ) : state === "uploading" || state === "processing" ? (
            <motion.div
              key="progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 flex flex-col items-center gap-4"
            >
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
              <div className="text-center">
                <p className="text-sm font-medium text-text-primary truncate max-w-xs">{fileName}</p>
                <p className="text-xs text-text-muted mt-1">
                  {state === "uploading" ? "Uploading to Cloud Storage..." : "Queuing YouTube video download..."}
                </p>
              </div>
              <div className="w-full max-w-sm">
                <div className="flex justify-between text-xs text-text-muted mb-1">
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-surface-hover rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ) : state === "complete" ? (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 flex flex-col items-center gap-3"
            >
              <CheckCircle className="w-12 h-12 text-success" />
              <p className="text-text-primary font-medium">Video submitted successfully!</p>
              <p className="text-sm text-text-secondary">AI pipeline is starting to analyze your content...</p>
              <Button variant="ghost" size="sm" onClick={reset}>Upload another</Button>
            </motion.div>
          ) : (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 flex flex-col items-center gap-3"
            >
              <AlertCircle className="w-12 h-12 text-error" />
              <p className="text-text-primary font-medium">Submission failed</p>
              <p className="text-sm text-error">{error}</p>
              <Button variant="ghost" size="sm" onClick={reset}>Try again</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* YouTube URL input */}
      <div className="flex gap-3">
        <Input
          id="youtube-url-input"
          placeholder="Or paste a YouTube URL, podcast, or stream link..."
          value={youtubeUrl}
          onChange={(e) => setYoutubeUrl(e.target.value)}
          leftIcon={<Link2 className="w-4 h-4" />}
          onKeyDown={(e) => e.key === "Enter" && handleYouTubeSubmit()}
          className="flex-1"
        />
        <Button
          variant="secondary"
          onClick={handleYouTubeSubmit}
          disabled={!youtubeUrl}
          id="youtube-submit-btn"
        >
          Import
        </Button>
      </div>
    </div>
  );
}
