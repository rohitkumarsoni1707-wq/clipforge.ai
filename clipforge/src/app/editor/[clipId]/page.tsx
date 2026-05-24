"use client";

import { useState, useRef, useCallback, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, Pause, Volume2, VolumeX, Scissors, RotateCcw, RotateCw,
  ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Download, Share2,
  AlignLeft, Film, Music, Type, Sparkles, Layers, Settings,
  FastForward, Rewind, Maximize2, FlipHorizontal, Crop,
  Wand2, Sun, Contrast, Palette, Wind, X, Check, ChevronDown
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

// ————— Types —————
type Tab = "caption" | "effects" | "audio" | "transitions" | "crop";
type CaptionStyle = "karaoke" | "viral" | "tiktok" | "cinematic" | "gaming" | "minimal";
type AspectRatio = "9:16" | "16:9" | "1:1" | "4:5" | "21:9";

const captionStyles: { id: CaptionStyle; label: string; preview: string; class: string }[] = [
  { id: "karaoke", label: "Karaoke", preview: "WORD BY WORD", class: "caption-karaoke" },
  { id: "viral", label: "Viral", preview: "BOLD IMPACT", class: "caption-viral" },
  { id: "tiktok", label: "TikTok", preview: "Clean Style", class: "caption-tiktok" },
  { id: "cinematic", label: "Cinematic", preview: "CINEMATIC", class: "caption-cinematic" },
  { id: "gaming", label: "Gaming", preview: "GAMING STYLE", class: "caption-gaming" },
  { id: "minimal", label: "Minimal", preview: "Minimal text", class: "caption-minimal" },
];

const effects = [
  { id: "none", label: "None" },
  { id: "blur", label: "Motion Blur" },
  { id: "zoom", label: "Zoom" },
  { id: "glitch", label: "Glitch" },
  { id: "vhs", label: "VHS" },
  { id: "cinematic", label: "Cinematic" },
  { id: "rgb", label: "RGB Split" },
  { id: "glow", label: "Glow" },
];

const transitions = [
  { id: "none", label: "None" },
  { id: "fade", label: "Fade" },
  { id: "swipe", label: "Swipe" },
  { id: "zoom", label: "Zoom" },
  { id: "blur", label: "Blur" },
  { id: "spin", label: "Spin" },
  { id: "flash", label: "Flash" },
];

const aspectRatios: AspectRatio[] = ["9:16", "16:9", "1:1", "4:5", "21:9"];

// ————— Export Modal —————
function ExportModal({ onClose }: { onClose: () => void }) {
  const [format, setFormat] = useState("mp4");
  const [quality, setQuality] = useState("1080p");
  const [fps, setFps] = useState("30");
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleExport = async () => {
    setExporting(true);
    for (let i = 0; i <= 100; i += 4) {
      await new Promise((r) => setTimeout(r, 80));
      setProgress(i);
    }
    toast.success("Export complete! Download started.");
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card rounded-2xl border border-white/10 p-6 w-full max-w-md"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-lg font-bold text-white">Export Clip</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg text-[#6b6b8a]"><X size={16} /></button>
        </div>

        {exporting ? (
          <div className="text-center py-4">
            <div className="progress-bar mb-3">
              <motion.div className="progress-fill" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
            </div>
            <p className="text-sm text-[#a1a1c0]">Rendering... {progress}%</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Format */}
            <div>
              <label className="block text-xs text-[#a1a1c0] mb-2 uppercase tracking-wide">Format</label>
              <div className="flex gap-2">
                {["mp4", "mov", "webm"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all uppercase ${
                      format === f ? "border-purple-500 bg-purple-500/20 text-purple-300" : "border-white/10 text-[#a1a1c0] hover:border-white/20"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            <div>
              <label className="block text-xs text-[#a1a1c0] mb-2 uppercase tracking-wide">Quality</label>
              <div className="grid grid-cols-3 gap-2">
                {["480p", "720p", "1080p", "2K", "4K"].map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                      quality === q ? "border-purple-500 bg-purple-500/20 text-purple-300" : "border-white/10 text-[#a1a1c0] hover:border-white/20"
                    } ${["2K", "4K"].includes(q) ? "relative" : ""}`}
                  >
                    {q}
                    {["2K", "4K"].includes(q) && (
                      <span className="absolute -top-2 right-0 text-[8px] badge badge-orange py-0.5">PRO</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* FPS */}
            <div>
              <label className="block text-xs text-[#a1a1c0] mb-2 uppercase tracking-wide">Frame Rate</label>
              <div className="flex gap-2">
                {["24", "30", "60"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFps(f)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${
                      fps === f ? "border-purple-500 bg-purple-500/20 text-purple-300" : "border-white/10 text-[#a1a1c0] hover:border-white/20"
                    }`}
                  >
                    {f} fps
                  </button>
                ))}
              </div>
            </div>

            <button
              id="export-final-btn"
              onClick={handleExport}
              className="btn btn-primary w-full py-3.5 rounded-xl text-sm mt-2"
            >
              <Download size={16} /> Export {quality} {format.toUpperCase()}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// ————— Timeline Component —————
function Timeline({ playing }: { playing: boolean }) {
  const tracks = [
    { id: "video", label: "Video", color: "bg-purple-500/60 border-purple-500/80", clips: [{ left: "5%", width: "60%" }] },
    { id: "audio", label: "Audio", color: "bg-green-500/60 border-green-500/80", clips: [{ left: "5%", width: "60%" }] },
    { id: "captions", label: "Captions", color: "bg-orange-500/60 border-orange-500/80", clips: [{ left: "5%", width: "55%" }] },
    { id: "effects", label: "Effects", color: "bg-blue-500/60 border-blue-500/80", clips: [{ left: "20%", width: "30%" }] },
  ];

  return (
    <div className="bg-[#080810] border-t border-white/5 flex flex-col" style={{ height: "220px" }}>
      {/* Timeline toolbar */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-white/5">
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-white/10 rounded text-[#6b6b8a] hover:text-white transition-colors">
            <ZoomOut size={14} />
          </button>
          <div className="text-xs text-[#6b6b8a] px-2">100%</div>
          <button className="p-1.5 hover:bg-white/10 rounded text-[#6b6b8a] hover:text-white transition-colors">
            <ZoomIn size={14} />
          </button>
        </div>
        <div className="h-4 w-px bg-white/10" />
        <span className="text-xs text-[#6b6b8a]">Timeline</span>
        <div className="ml-auto flex gap-1">
          <button className="p-1.5 hover:bg-white/10 rounded text-[#6b6b8a] text-xs">Snap</button>
        </div>
      </div>

      {/* Scrollable tracks */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-thin">
        <div style={{ minWidth: "800px", padding: "8px 16px" }}>
          {/* Time ruler */}
          <div className="flex mb-2 relative h-5">
            {[0, 5, 10, 15, 20, 25, 30, 35, 40, 45].map((t) => (
              <div key={t} className="absolute text-[10px] text-[#6b6b8a]" style={{ left: `${t * 2.1}%` }}>
                0:{t.toString().padStart(2, "0")}
              </div>
            ))}
            {/* Playhead */}
            <motion.div
              className="absolute top-0 w-0.5 h-full bg-purple-400 z-10"
              animate={{ left: playing ? ["5%", "65%"] : "5%" }}
              transition={playing ? { duration: 10, ease: "linear", repeat: Infinity } : {}}
            />
          </div>

          {/* Tracks */}
          <div className="space-y-1.5">
            {tracks.map((track) => (
              <div key={track.id} className="flex items-center gap-2">
                <div className="w-16 text-[11px] text-[#6b6b8a] flex-shrink-0 text-right">{track.label}</div>
                <div className="timeline-track flex-1 relative" style={{ height: "36px" }}>
                  {track.clips.map((clip, i) => (
                    <div
                      key={i}
                      className={`timeline-clip ${track.id === "audio" ? "timeline-clip-audio" : track.id === "captions" ? "timeline-clip-caption" : ""}`}
                      style={{ left: clip.left, width: clip.width }}
                    >
                      <span className="text-[10px] text-white/70 truncate">{track.label} 1</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ————— Main Editor —————
export default function EditorPage({ params }: { params: Promise<{ clipId: string }> }) {
  const unwrappedParams = use(params);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("caption");
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>("karaoke");
  const [selectedEffect, setSelectedEffect] = useState("none");
  const [selectedTransition, setSelectedTransition] = useState("none");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [showExport, setShowExport] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [speed, setSpeed] = useState(1);
  const [captionSettings, setCaptionSettings] = useState({
    fontSize: 28,
    color: "#ffffff",
    highlight: "#f97316",
    strokeWidth: 2,
    animation: "word-by-word",
  });
  const [captionText, setCaptionText] = useState("The moment that changed everything for my business...");

  // Sync play state
  useCallback(() => {
    if (videoRef.current) {
      if (playing) videoRef.current.play();
      else videoRef.current.pause();
    }
  }, [playing]);

  const tabs: { id: Tab; icon: typeof Film; label: string }[] = [
    { id: "caption", icon: Type, label: "Captions" },
    { id: "effects", icon: Wand2, label: "Effects" },
    { id: "audio", icon: Music, label: "Audio" },
    { id: "transitions", icon: Layers, label: "Transitions" },
  ];

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="h-screen bg-[#0a0a0f] flex flex-col overflow-hidden">
      {/* Top Bar */}
      <header className="flex-shrink-0 h-14 glass-card border-b border-white/5 flex items-center px-4 gap-3">
        <Link href="/dashboard/clips/demo-project-1" className="flex items-center gap-1 text-[#6b6b8a] hover:text-white transition-colors text-sm">
          <ChevronLeft size={16} /> Back
        </Link>
        <div className="w-px h-6 bg-white/10" />
        <div className="flex items-center gap-2">
          <Film size={16} className="text-purple-400" />
          <span className="text-sm font-medium text-white truncate max-w-[200px]">
            The moment that changed everything
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => toast.success("Project saved!")} className="btn btn-ghost py-1.5 px-3 rounded-lg text-xs">
            <Check size={13} /> Save
          </button>
          <button className="btn btn-ghost py-1.5 px-3 rounded-lg text-xs">
            <Share2 size={13} /> Share
          </button>
          <button
            id="open-export-modal"
            onClick={() => setShowExport(true)}
            className="btn btn-primary py-1.5 px-4 rounded-lg text-sm"
          >
            <Download size={14} /> Export
          </button>
        </div>
      </header>

      {/* Main Editor Area */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left Panel — Tools */}
        <div className="w-[260px] flex-shrink-0 glass-card border-r border-white/5 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="flex overflow-x-auto no-scrollbar border-b border-white/5">
            {tabs.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center gap-1 px-3 py-2.5 text-[10px] font-medium transition-all flex-shrink-0 border-b-2 ${
                  activeTab === id
                    ? "border-purple-500 text-purple-300 bg-purple-500/10"
                    : "border-transparent text-[#6b6b8a] hover:text-white"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          {/* Panel Content */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
            <AnimatePresence mode="wait">
              {activeTab === "caption" && (
                <motion.div key="caption" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider">Edit Text</h4>
                    <textarea
                      value={captionText}
                      onChange={(e) => setCaptionText(e.target.value)}
                      className="w-full input-base text-sm resize-none h-20"
                      placeholder="Enter subtitle text..."
                    />
                  </div>

                  <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider pt-2 border-t border-white/5">Caption Style</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {captionStyles.map((s) => (
                      <button
                        key={s.id}
                        id={`caption-style-${s.id}`}
                        onClick={() => setCaptionStyle(s.id)}
                        className={`rounded-xl border p-2 text-center transition-all ${
                          captionStyle === s.id ? "border-purple-500 bg-purple-500/15" : "border-white/5 hover:border-white/15 bg-white/2"
                        }`}
                      >
                        <div className="aspect-video bg-black rounded-lg mb-1.5 flex items-center justify-center overflow-hidden">
                          <span className={`text-[8px] font-bold ${s.class}`}>{s.preview}</span>
                        </div>
                        <span className="text-[10px] text-[#a1a1c0]">{s.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-[#a1a1c0] mb-1.5 block">Font Size: {captionSettings.fontSize}px</label>
                      <input type="range" min={14} max={48} value={captionSettings.fontSize}
                        onChange={(e) => setCaptionSettings({ ...captionSettings, fontSize: Number(e.target.value) })}
                        className="w-full accent-purple-500" />
                    </div>
                    <div>
                      <label className="text-xs text-[#a1a1c0] mb-1.5 block">Stroke Width: {captionSettings.strokeWidth}px</label>
                      <input type="range" min={0} max={6} value={captionSettings.strokeWidth}
                        onChange={(e) => setCaptionSettings({ ...captionSettings, strokeWidth: Number(e.target.value) })}
                        className="w-full accent-purple-500" />
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className="text-xs text-[#a1a1c0] mb-1.5 block">Text Color</label>
                        <div className="flex items-center gap-2 input-base py-2 cursor-pointer">
                          <div className="w-5 h-5 rounded" style={{ background: captionSettings.color }} />
                          <span className="text-xs">{captionSettings.color}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-[#a1a1c0] mb-1.5 block">Highlight</label>
                        <div className="flex items-center gap-2 input-base py-2 cursor-pointer">
                          <div className="w-5 h-5 rounded" style={{ background: captionSettings.highlight }} />
                          <span className="text-xs">{captionSettings.highlight}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "effects" && (
                <motion.div key="effects" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
                  <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider">Video Effects</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {effects.map((e) => (
                      <button
                        key={e.id}
                        id={`effect-${e.id}`}
                        onClick={() => setSelectedEffect(e.id)}
                        className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
                          selectedEffect === e.id ? "border-purple-500 bg-purple-500/20 text-purple-300" : "border-white/5 text-[#a1a1c0] hover:border-white/20"
                        }`}
                      >
                        {e.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/5">
                    <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider">Adjustments</h4>
                    {[
                      { label: "Brightness", value: brightness, setter: setBrightness },
                      { label: "Contrast", value: contrast, setter: setContrast },
                      { label: "Saturation", value: saturation, setter: setSaturation },
                    ].map(({ label, value, setter }) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs text-[#a1a1c0] mb-1">
                          <span>{label}</span><span>{value}%</span>
                        </div>
                        <input type="range" min={0} max={200} value={value}
                          onChange={(e) => setter(Number(e.target.value))}
                          className="w-full accent-purple-500" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "audio" && (
                <motion.div key="audio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
                  <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider">Audio Settings</h4>
                  <div className="space-y-3">
                    {[
                      { label: "Volume", value: 80 },
                      { label: "Background Music", value: 30 },
                      { label: "Noise Reduction", value: 70 },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs text-[#a1a1c0] mb-1">
                          <span>{label}</span><span>{value}%</span>
                        </div>
                        <input type="range" min={0} max={100} defaultValue={value} className="w-full accent-purple-500" />
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-2">
                      <span className="text-xs text-[#a1a1c0]">Auto-remove silence</span>
                      <div className="relative w-10 h-5 rounded-full bg-purple-500 cursor-pointer">
                        <div className="absolute right-1 top-0.5 w-4 h-4 rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "transitions" && (
                <motion.div key="transitions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                  <h4 className="text-xs font-semibold text-[#a1a1c0] uppercase tracking-wider">Transitions</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {transitions.map((t) => (
                      <button
                        key={t.id}
                        id={`transition-${t.id}`}
                        onClick={() => setSelectedTransition(t.id)}
                        className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
                          selectedTransition === t.id ? "border-purple-500 bg-purple-500/20 text-purple-300" : "border-white/5 text-[#a1a1c0] hover:border-white/20"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center — Video Preview */}
        <div className="flex-1 flex flex-col items-center justify-center bg-[#050508] overflow-hidden min-w-0 relative">
          
          {/* Prominent Aspect Ratio Selector */}
          <div className="absolute top-4 z-10 flex gap-2 glass px-2 py-1.5 rounded-xl border border-white/10">
            {aspectRatios.map((r) => (
              <button
                key={r}
                onClick={() => setAspectRatio(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  aspectRatio === r ? "bg-purple-500 text-white shadow-glow-sm" : "text-[#a1a1c0] hover:text-white hover:bg-white/5"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          {/* Video Container */}
          <div className="flex-1 flex items-center justify-center w-full p-4">
            <div
              className="relative bg-black rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
              style={{
                aspectRatio: aspectRatio === "9:16" ? "9/16" : aspectRatio === "16:9" ? "16/9" : aspectRatio === "1:1" ? "1/1" : aspectRatio === "4:5" ? "4/5" : "21/9",
                maxHeight: "calc(100% - 32px)",
                maxWidth: "100%",
                filter: `brightness(${brightness/100}) contrast(${contrast/100}) saturate(${saturation/100})`,
              }}
            >
              {/* Video element */}
              <video
                ref={videoRef}
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                className="w-full h-full object-cover"
                loop
                muted={muted}
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    setVideoProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
                  }
                }}
              />

              {/* Caption overlay */}
              <div className="absolute bottom-10 left-0 right-0 text-center px-4 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={captionStyles.find((s) => s.id === captionStyle)?.class}
                  style={{ fontSize: `${Math.max(10, captionSettings.fontSize * 0.5)}px`, textShadow: `0 2px ${captionSettings.strokeWidth}px rgba(0,0,0,0.8)` }}
                >
                  {captionText}
                </motion.div>
              </div>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="w-full px-6 pb-4 flex flex-col gap-3">
            {/* Scrubber */}
            <div className="relative">
              <div className="progress-bar cursor-pointer" onClick={(e) => {
                if (videoRef.current) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const percent = (e.clientX - rect.left) / rect.width;
                  videoRef.current.currentTime = percent * videoRef.current.duration;
                }
              }}>
                <motion.div
                  className="progress-fill"
                  style={{ width: `${videoProgress}%` }}
                />
              </div>
            </div>
            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/10 rounded-lg text-[#6b6b8a] hover:text-white transition-colors">
                  <Rewind size={16} />
                </button>
                <button
                  id="editor-play-pause"
                  onClick={handlePlayPause}
                  className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center shadow-glow-sm hover:shadow-glow-purple transition-all"
                >
                  {playing ? <Pause size={18} className="text-white" /> : <Play size={18} className="text-white ml-0.5" />}
                </button>
                <button className="p-2 hover:bg-white/10 rounded-lg text-[#6b6b8a] hover:text-white transition-colors">
                  <FastForward size={16} />
                </button>
                <button
                  onClick={() => setMuted(!muted)}
                  className="p-2 hover:bg-white/10 rounded-lg text-[#6b6b8a] hover:text-white transition-colors"
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <span className="text-xs text-[#6b6b8a]">0:00 / 0:28</span>
              </div>

              <div className="flex items-center gap-1">
                {/* Speed */}
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="bg-transparent border border-white/10 rounded-lg px-2 py-1 text-xs text-[#a1a1c0] cursor-pointer"
                >
                  {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((s) => (
                    <option key={s} value={s}>{s}x</option>
                  ))}
                </select>
                <button className="p-2 hover:bg-white/10 rounded-lg text-[#6b6b8a] hover:text-white">
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel — Quick Actions */}
        <div className="w-[56px] flex-shrink-0 glass-card border-l border-white/5 flex flex-col items-center py-4 gap-2">
          {[
            { icon: Scissors, label: "Split", action: () => toast.success("Split at playhead") },
            { icon: RotateCcw, label: "Undo", action: () => toast.success("Undo") },
            { icon: RotateCw, label: "Redo", action: () => toast.success("Redo") },
            { icon: FlipHorizontal, label: "Flip", action: () => toast.success("Flip horizontal") },
            { icon: Crop, label: "Crop", action: () => setActiveTab("crop") },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              title={label}
              className="w-10 h-10 rounded-xl flex flex-col items-center justify-center gap-1 hover:bg-white/10 text-[#6b6b8a] hover:text-white transition-all group"
            >
              <Icon size={16} />
              <span className="text-[8px] group-hover:text-white">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <Timeline playing={playing} />

      {/* Export Modal */}
      <AnimatePresence>
        {showExport && <ExportModal onClose={() => setShowExport(false)} />}
      </AnimatePresence>
    </div>
  );
}
