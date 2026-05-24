"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import {
  Upload, Video, Link2, ChevronRight, X, Film, CheckCircle,
  AlertCircle, Loader2, Settings2, Globe, Clock, Zap
} from "lucide-react";
import { toast } from "sonner";

const clipLengths = ["<15s", "<30s", "<60s", "<90s", "2min", "3min"];
const languages = ["Auto-detect", "English", "Spanish", "French", "German", "Hindi", "Portuguese", "Japanese", "Korean", "Arabic"];
const genres = ["Auto", "Education", "Podcast", "Interview", "Tutorial", "Comedy", "Motivation", "News", "Gaming", "Sports"];
const subtitleStyles = [
  { id: "karaoke", label: "Karaoke", preview: "WORD BY WORD", color: "text-orange-400" },
  { id: "viral", label: "Viral", preview: "BOLD IMPACT", color: "text-yellow-400" },
  { id: "tiktok", label: "TikTok", preview: "Clean Style", color: "text-pink-400" },
  { id: "cinematic", label: "Cinematic", preview: "CINEMATIC", color: "text-blue-400" },
  { id: "gaming", label: "Gaming", preview: "GAMING STYLE", color: "text-green-400" },
  { id: "minimal", label: "Minimal", preview: "Minimal Clean", color: "text-white" },
  { id: "instagram", label: "Instagram", preview: "IG Style", color: "text-pink-300" },
  { id: "static", label: "Static", preview: "Static Text", color: "text-gray-400" },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"upload" | "youtube">("upload");
  const [ytUrl, setYtUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [settings, setSettings] = useState({
    language: "Auto-detect",
    genre: "Auto",
    clipLength: "<30s",
    clipCount: 6,
    subtitleStyle: "karaoke",
    agenticMode: true,
    timeRangeStart: 0,
    timeRangeEnd: 100,
  });

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) {
      setUploadedFile(accepted[0]);
      simulateUpload();
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "video/*": [".mp4", ".mov", ".avi", ".mkv", ".webm"] },
    maxSize: 10 * 1024 * 1024 * 1024, // 10GB
    multiple: false,
  });

  const simulateUpload = async () => {
    setUploading(true);
    for (let i = 0; i <= 100; i += 5) {
      await new Promise((r) => setTimeout(r, 80));
      setUploadProgress(i);
    }
    setUploading(false);
    toast.success("Video uploaded! Configure settings below.");
  };

  const handleProcess = async () => {
    if (mode === "youtube" && !ytUrl) {
      toast.error("Please enter a YouTube URL");
      return;
    }
    if (mode === "upload" && !uploadedFile) {
      toast.error("Please upload a video file");
      return;
    }
    toast.loading("Starting AI processing...", { id: "processing" });
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Project created! AI is processing your video.", { id: "processing" });
    router.push("/dashboard/processing/demo-project-1");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 text-[#6b6b8a] text-sm mb-4">
          <span>Dashboard</span>
          <ChevronRight size={14} />
          <span className="text-white">New Project</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white">
          Create New Project
        </h1>
        <p className="text-[#a1a1c0] text-sm mt-1">Upload a video or paste a YouTube link to get started</p>
      </motion.div>

      {/* Mode Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex rounded-xl glass border border-white/8 p-1 w-fit"
      >
        {[
          { id: "upload", icon: Upload, label: "Upload Video" },
          { id: "youtube", icon: Video, label: "YouTube Link" },
        ].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setMode(id as "upload" | "youtube")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              mode === id
                ? "bg-purple-600 text-white shadow-glow-sm"
                : "text-[#a1a1c0] hover:text-white"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </motion.div>

      {/* Upload Area / YouTube Input */}
      <AnimatePresence mode="wait">
        {mode === "upload" ? (
          <motion.div key="upload" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            {!uploadedFile ? (
              <div
                {...getRootProps()}
                className={`glass-card rounded-2xl border-2 border-dashed p-16 text-center cursor-pointer transition-all ${
                  isDragActive ? "border-purple-500 bg-purple-500/10" : "border-white/10 hover:border-purple-500/40 hover:bg-white/2"
                }`}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all ${isDragActive ? "gradient-primary" : "bg-white/5"}`}>
                    <Upload size={32} className={isDragActive ? "text-white" : "text-[#6b6b8a]"} />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">
                    {isDragActive ? "Drop your video here!" : "Drag & drop your video"}
                  </h3>
                  <p className="text-[#a1a1c0] text-sm mb-4">or click to browse files</p>
                  <div className="flex flex-wrap justify-center gap-2 text-xs text-[#6b6b8a]">
                    {["MP4", "MOV", "AVI", "MKV", "WebM"].map((fmt) => (
                      <span key={fmt} className="badge badge-purple">{fmt}</span>
                    ))}
                  </div>
                  <p className="text-xs text-[#6b6b8a] mt-3">Free: up to 1GB · Pro: up to 10GB</p>
                </div>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-6 border border-white/8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <Film size={24} className="text-purple-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white text-sm truncate">{uploadedFile.name}</div>
                    <div className="text-xs text-[#6b6b8a] mt-0.5">
                      {(uploadedFile.size / (1024 * 1024)).toFixed(1)} MB
                    </div>
                    {uploading ? (
                      <div className="mt-2">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${uploadProgress}%` }} />
                        </div>
                        <div className="text-xs text-purple-400 mt-1">{uploadProgress}% uploaded</div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs text-green-400 mt-1">
                        <CheckCircle size={12} /> Upload complete
                      </div>
                    )}
                  </div>
                  <button onClick={() => { setUploadedFile(null); setUploadProgress(0); }} className="p-2 hover:bg-white/10 rounded-lg text-[#6b6b8a] hover:text-white transition-colors">
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="youtube" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="glass-card rounded-2xl p-6 border border-white/8">
              <label className="block text-sm font-medium text-[#a1a1c0] mb-3">
                YouTube Video URL
              </label>
              <div className="relative">
                <Video size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400" />
                <input
                  id="youtube-url-input"
                  type="url"
                  placeholder="https://youtube.com/watch?v=..."
                  value={ytUrl}
                  onChange={(e) => setYtUrl(e.target.value)}
                  className="input-base pl-12 pr-4"
                />
              </div>
              <p className="text-xs text-[#6b6b8a] mt-2">
                Supports youtube.com, youtu.be, and Shorts URLs
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card rounded-2xl p-6 border border-white/8 space-y-6"
      >
        <button 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center justify-between w-full group"
        >
          <div className="flex items-center gap-2">
            <Settings2 size={16} className="text-purple-400" />
            <h3 className="font-semibold text-white">Advanced Settings</h3>
          </div>
          <ChevronRight size={16} className={`text-[#6b6b8a] transition-transform ${showAdvanced ? "rotate-90" : ""} group-hover:text-white`} />
        </button>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-6 pt-2"
            >
              {/* Language / Genre / Clip Length row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#a1a1c0] mb-2 uppercase tracking-wide">
                    <Globe size={10} className="inline mr-1" />Language
                  </label>
                  <select
                    id="settings-language"
                    value={settings.language}
                    onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                    className="input-base text-sm"
                  >
                    {languages.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1c0] mb-2 uppercase tracking-wide">Genre</label>
                  <select
                    id="settings-genre"
                    value={settings.genre}
                    onChange={(e) => setSettings({ ...settings, genre: e.target.value })}
                    className="input-base text-sm"
                  >
                    {genres.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1c0] mb-2 uppercase tracking-wide">
                    <Clock size={10} className="inline mr-1" />Clip Length
                  </label>
                  <select
                    id="settings-clip-length"
                    value={settings.clipLength}
                    onChange={(e) => setSettings({ ...settings, clipLength: e.target.value })}
                    className="input-base text-sm"
                  >
                    {clipLengths.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              {/* Clip count */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-medium text-[#a1a1c0] uppercase tracking-wide">
                    Number of clips: <span className="text-white font-bold">{settings.clipCount}</span>
                  </label>
                </div>
                <input
                  id="clip-count-slider"
                  type="range"
                  min={1}
                  max={12}
                  value={settings.clipCount}
                  onChange={(e) => setSettings({ ...settings, clipCount: Number(e.target.value) })}
                  className="w-full accent-purple-500"
                />
                <div className="flex justify-between text-xs text-[#6b6b8a] mt-1">
                  <span>1</span><span>12</span>
                </div>
              </div>

              {/* Agentic Mode */}
              <div className="flex items-center justify-between py-3 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Zap size={14} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">Agentic Mode</div>
                    <div className="text-xs text-[#6b6b8a]">Improves clip quality (1.2x credits)</div>
                  </div>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, agenticMode: !settings.agenticMode })}
                  className={`relative w-12 h-6 rounded-full transition-all ${settings.agenticMode ? "bg-purple-500" : "bg-white/10"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.agenticMode ? "right-1" : "left-1"}`} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Subtitle Style Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-2xl p-6 border border-white/8"
      >
        <h3 className="font-semibold text-white mb-4 text-sm">Subtitle Style</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {subtitleStyles.map((style) => (
            <button
              key={style.id}
              id={`subtitle-style-${style.id}`}
              onClick={() => setSettings({ ...settings, subtitleStyle: style.id })}
              className={`rounded-xl border p-3 text-center transition-all ${
                settings.subtitleStyle === style.id
                  ? "border-purple-500 bg-purple-500/15"
                  : "border-white/5 hover:border-white/15 bg-white/2"
              }`}
            >
              <div className="aspect-video bg-black rounded-lg mb-2 flex items-center justify-center overflow-hidden">
                <span className={`text-[10px] font-bold ${style.color}`}>{style.preview}</span>
              </div>
              <span className="text-xs text-[#a1a1c0]">{style.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Submit */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <button
          id="process-video-btn"
          onClick={handleProcess}
          className="btn btn-primary py-4 px-8 rounded-xl text-base flex-1"
        >
          <Zap size={18} />
          Generate AI Clips
          <ChevronRight size={16} />
        </button>
        <button onClick={() => router.back()} className="btn btn-ghost py-4 px-6 rounded-xl text-sm">
          Cancel
        </button>
      </motion.div>
    </div>
  );
}
