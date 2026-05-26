"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import {
  Play, Pause, SkipBack, SkipForward, Volume2, ZoomIn, ZoomOut,
  Download, Scissors, Sparkles, Captions, Palette, RefreshCw,
  Check, ChevronDown, Bold, Italic, Type, AlignCenter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const SUBTITLE_EFFECTS = ["None", "Fade", "Bounce", "Slide", "Pop", "Karaoke", "Word-by-Word", "Highlight", "Glow"];
const FONT_OPTIONS = ["Inter", "Montserrat", "Poppins", "Oswald", "Bebas Neue", "Bangers"];
const QUALITY_OPTIONS = ["480p", "720p", "1080p", "2K", "4K"];
const FORMAT_OPTIONS = ["MP4", "MOV", "WEBM"];
const ASPECT_RATIOS = ["9:16", "16:9", "1:1", "4:5"];

const mockSubtitles = [
  { id: 1, start: 0, end: 2.5, text: "Welcome to our product launch webinar!" },
  { id: 2, start: 2.5, end: 5.0, text: "Today we're revealing something incredible." },
  { id: 3, start: 5.0, end: 8.2, text: "This changes everything about marketing AI." },
  { id: 4, start: 8.2, end: 11.0, text: "Let's dive straight in. 🚀" },
];

const mockHooks = [
  { hook: "Nobody tells you THIS about AI marketing...", title: "The Secret AI Strategy That 10x'd Our Revenue", emoji: "🤫" },
  { hook: "I spent $50K on marketing. Here's what failed.", title: "Wasting $50K Taught Me This Lesson", emoji: "💸" },
  { hook: "Stop doing this. Do THIS instead.", title: "The Marketing Mistake Everyone Makes in 2024", emoji: "🛑" },
];

export default function EditorPage({ params }: { params: { id: string } }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(58.4); // Will be updated by video metadata
  const [volume, setVolume] = useState(80);
  const [zoom, setZoom] = useState(1);
  const [activeTab, setActiveTab] = useState<"subtitles" | "style" | "ai" | "export">("subtitles");
  const [selectedSubtitle, setSelectedSubtitle] = useState<number | null>(null);
  const [selectedEffect, setSelectedEffect] = useState("Fade");
  const [selectedFont, setSelectedFont] = useState("Inter");
  const [fontSize, setFontSize] = useState(24);
  const [textColor, setTextColor] = useState("#FFFFFF");
  const [selectedQuality, setSelectedQuality] = useState("1080p");
  const [selectedFormat, setSelectedFormat] = useState("MP4");
  const [selectedRatio, setSelectedRatio] = useState("9:16");
  const [selectedHook, setSelectedHook] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [subtitleText, setSubtitleText] = useState(mockSubtitles.map(s => s.text));

  const timePercent = (currentTime / duration) * 100;

  const handleRender = () => {
    setIsRendering(true);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 5;
      if (p >= 100) { p = 100; clearInterval(iv); }
      setRenderProgress(Math.min(p, 100));
    }, 300);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8 -mt-4 sm:-mt-6 lg:-mt-8">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 glass border-b border-border flex-shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-text-primary">The Future of AI Marketing</h2>
          <div className="flex items-center gap-2">
            <Badge variant="success" dot size="sm">Ready to Export</Badge>
            <span className="text-xs text-text-muted">Virality Score: <span className="text-success font-bold">94</span></span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} id="editor-save">
            Save
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={handleRender}
            id="editor-export"
          >
            Export
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main content: Preview + Timeline */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video preview */}
          <div className="flex-1 flex items-center justify-center bg-black p-4 overflow-hidden">
            <div
              className="relative bg-black rounded-xl overflow-hidden shadow-elevated"
              style={{
                aspectRatio: selectedRatio.replace(":", "/"),
                maxHeight: "100%",
                maxWidth: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Actual Video Element */}
              <video
                ref={videoRef}
                src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                className="w-full h-full object-cover"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setPlaying(false)}
                onClick={togglePlay}
                playsInline
              />
              {/* Subtitle overlay */}
              {selectedSubtitle !== null && (
                <div className="absolute bottom-6 left-3 right-3 text-center">
                  <span
                    className="text-white font-bold drop-shadow-lg"
                    style={{ fontSize: `${fontSize * 0.7}px`, color: textColor, fontFamily: selectedFont }}
                  >
                    {subtitleText[selectedSubtitle] || mockSubtitles[selectedSubtitle]?.text}
                  </span>
                </div>
              )}
              {/* Current time subtitle */}
              {selectedSubtitle === null && (
                <div className="absolute bottom-6 left-3 right-3 text-center">
                  <span
                    className="text-white font-bold drop-shadow-lg"
                    style={{ fontSize: `${fontSize * 0.7}px`, color: textColor, fontFamily: selectedFont }}
                  >
                    {mockSubtitles.find(s => currentTime >= s.start && currentTime <= s.end)?.text || ""}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Playback controls */}
          <div className="glass border-t border-border px-4 py-3 flex-shrink-0">
            {/* Seek bar */}
            <div className="relative h-1.5 bg-surface-hover rounded-full mb-3 cursor-pointer group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                handleSeek(x * duration);
              }}
            >
              <div className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full" style={{ width: `${timePercent}%` }} />
              <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary shadow-glow-sm opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `calc(${timePercent}% - 6px)` }} />
            </div>
            {/* Controls row */}
            <div className="flex items-center gap-3">
              <button className="text-text-muted hover:text-text-primary transition-colors" id="editor-skip-back" onClick={() => handleSeek(Math.max(0, currentTime - 5))}><SkipBack className="w-4 h-4" /></button>
              <button
                id="editor-play-pause"
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
              >
                {playing ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white fill-white ml-0.5" />}
              </button>
              <button className="text-text-muted hover:text-text-primary transition-colors" id="editor-skip-fwd" onClick={() => handleSeek(Math.min(duration, currentTime + 5))}><SkipForward className="w-4 h-4" /></button>
              <span className="text-xs font-mono text-text-muted ml-2">
                {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2,"0")} / {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2,"0")}
              </span>
              <div className="ml-auto flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-text-muted" />
                <input id="editor-volume" type="range" min={0} max={100} value={volume} onChange={(e) => {
                  setVolume(Number(e.target.value));
                  if (videoRef.current) videoRef.current.volume = Number(e.target.value) / 100;
                }} className="w-20 accent-violet-500" />
                <button id="editor-zoom-out" onClick={() => setZoom(z => Math.max(0.5, z - 0.25))} className="text-text-muted hover:text-text-primary"><ZoomOut className="w-4 h-4" /></button>
                <span className="text-xs font-mono text-text-muted">{zoom}x</span>
                <button id="editor-zoom-in" onClick={() => setZoom(z => Math.min(3, z + 0.25))} className="text-text-muted hover:text-text-primary"><ZoomIn className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="glass border-t border-border p-3 flex-shrink-0">
            <div className="h-14 relative bg-surface-hover rounded-xl overflow-hidden cursor-pointer"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                handleSeek((e.clientX - rect.left) / rect.width * duration);
              }}
            >
              {/* Subtitle blocks */}
              {mockSubtitles.map((sub) => (
                <div
                  key={sub.id}
                  className={cn(
                    "absolute top-2 bottom-2 rounded-lg border cursor-pointer transition-all text-[10px] px-2 flex items-center overflow-hidden shadow-sm",
                    selectedSubtitle === sub.id - 1
                      ? "bg-primary/50 border-primary shadow-glow-sm z-10"
                      : "bg-primary/20 border-primary/40 hover:border-primary hover:bg-primary/30"
                  )}
                  style={{ left: `${(sub.start / duration) * 100}%`, width: `${((sub.end - sub.start) / duration) * 100}%` }}
                  onClick={(e) => { e.stopPropagation(); setSelectedSubtitle(sub.id - 1); }}
                >
                  <span className="text-primary-light truncate">{sub.text.slice(0, 20)}...</span>
                </div>
              ))}
              {/* Playhead */}
              <div className="absolute top-0 bottom-0 w-0.5 bg-error z-10 pointer-events-none" style={{ left: `${timePercent}%` }}>
                <div className="absolute -top-1 -left-1.5 w-3 h-3 rounded-full bg-error" />
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-72 xl:w-80 glass border-l border-border flex flex-col overflow-hidden flex-shrink-0">
          {/* Panel tabs */}
          <div className="flex border-b border-border flex-shrink-0">
            {[
              { key: "subtitles", icon: Captions, label: "Captions" },
              { key: "style", icon: Palette, label: "Style" },
              { key: "ai", icon: Sparkles, label: "AI" },
              { key: "export", icon: Download, label: "Export" },
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                id={`editor-tab-${key}`}
                onClick={() => setActiveTab(key as any)}
                className={cn(
                  "flex-1 py-2.5 text-xs font-medium flex flex-col items-center gap-1 transition-all",
                  activeTab === key
                    ? "text-primary-light border-b-2 border-primary"
                    : "text-text-muted hover:text-text-secondary"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar">

            {/* Subtitles tab */}
            {activeTab === "subtitles" && (
              <div className="space-y-3">
                <p className="text-xs text-text-muted">Click a subtitle to edit it</p>
                {mockSubtitles.map((sub, i) => (
                  <div
                    key={sub.id}
                    id={`subtitle-${sub.id}`}
                    onClick={() => setSelectedSubtitle(i)}
                    className={cn(
                      "rounded-xl p-3 cursor-pointer transition-all",
                      selectedSubtitle === i ? "border-animated glass-strong" : "glass hover:border-primary/20"
                    )}
                  >
                    <div className="text-xs font-mono text-text-muted mb-1">
                      {sub.start.toFixed(1)}s — {sub.end.toFixed(1)}s
                    </div>
                    {selectedSubtitle === i ? (
                      <textarea
                        className="w-full bg-surface-hover border border-primary/40 focus:border-primary focus:bg-surface-active rounded-lg p-2 text-sm text-text-primary outline-none resize-none transition-all"
                        value={subtitleText[i]}
                        onChange={(e) => {
                          const newTexts = [...subtitleText];
                          newTexts[i] = e.target.value;
                          setSubtitleText(newTexts);
                        }}
                        rows={2}
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <p className="text-sm text-text-primary">{subtitleText[i]}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Style tab */}
            {activeTab === "style" && (
              <div className="space-y-5">
                {/* Font */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary flex items-center gap-1.5"><Type className="w-3.5 h-3.5" />Font Family</label>
                  <select
                    id="style-font"
                    value={selectedFont}
                    onChange={(e) => setSelectedFont(e.target.value)}
                    className="w-full glass rounded-xl px-3 py-2 text-sm text-text-primary bg-surface outline-none border border-border focus:border-primary/50"
                  >
                    {FONT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                {/* Font size */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-xs font-medium text-text-secondary">Font Size</label>
                    <span className="text-xs font-mono text-primary-light">{fontSize}px</span>
                  </div>
                  <input id="style-font-size" type="range" min={12} max={60} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-violet-500" />
                </div>
                {/* Color */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary">Text Color</label>
                  <div className="flex gap-2 items-center">
                    <input id="style-color" type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-8 h-8 rounded-lg cursor-pointer border border-border bg-transparent" />
                    <span className="text-xs font-mono text-text-muted">{textColor}</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {["#FFFFFF","#FFFF00","#00FFFF","#FF6B6B","#A855F7"].map(c => (
                      <button key={c} onClick={() => setTextColor(c)} className="w-6 h-6 rounded-full border border-border hover:scale-110 transition-transform" style={{ background: c }} />
                    ))}
                  </div>
                </div>
                {/* Animation effect */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary">Caption Animation</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SUBTITLE_EFFECTS.map(effect => (
                      <button
                        key={effect}
                        id={`effect-${effect.toLowerCase()}`}
                        onClick={() => setSelectedEffect(effect)}
                        className={cn(
                          "px-2 py-1.5 rounded-lg text-xs font-medium transition-all",
                          selectedEffect === effect
                            ? "bg-primary/20 text-primary-light border border-primary/40"
                            : "glass text-text-secondary hover:text-text-primary"
                        )}
                      >
                        {effect}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* AI Hooks tab */}
            {activeTab === "ai" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-text-primary">AI Hook Suggestions</h4>
                  <Button variant="ghost" size="icon-sm" id="ai-regenerate"><RefreshCw className="w-3.5 h-3.5" /></Button>
                </div>
                {mockHooks.map((hook, i) => (
                  <div
                    key={i}
                    id={`hook-${i}`}
                    onClick={() => setSelectedHook(i)}
                    className={cn(
                      "rounded-xl p-3 cursor-pointer transition-all space-y-2",
                      selectedHook === i ? "border-animated glass-strong" : "glass hover:border-primary/20"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{hook.emoji}</span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-text-primary">{hook.title}</p>
                        <p className="text-xs text-text-secondary mt-1 italic">&ldquo;{hook.hook}&rdquo;</p>
                      </div>
                      {selectedHook === i && <Check className="w-4 h-4 text-success flex-shrink-0" />}
                    </div>
                  </div>
                ))}
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-text-muted mb-2">B-Roll Suggestions</p>
                  {["Stock footage of AI robot", "Graph showing growth chart", "Split-screen of before/after"].map((suggestion, i) => (
                    <div key={i} className="glass rounded-xl p-2.5 mb-2 text-xs text-text-secondary">{suggestion}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Export tab */}
            {activeTab === "export" && (
              <div className="space-y-5">
                {/* Quality */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary">Quality</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {QUALITY_OPTIONS.map(q => (
                      <button key={q} id={`quality-${q}`} onClick={() => setSelectedQuality(q)}
                        className={cn("py-1.5 rounded-lg text-xs font-medium transition-all", selectedQuality === q ? "bg-primary text-white" : "glass text-text-secondary")}>
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Format */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary">Format</label>
                  <div className="flex gap-2">
                    {FORMAT_OPTIONS.map(f => (
                      <button key={f} id={`format-${f.toLowerCase()}`} onClick={() => setSelectedFormat(f)}
                        className={cn("flex-1 py-1.5 rounded-lg text-xs font-medium transition-all", selectedFormat === f ? "bg-primary text-white" : "glass text-text-secondary")}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Aspect ratio */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-text-secondary">Aspect Ratio</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {ASPECT_RATIOS.map(ar => (
                      <button key={ar} id={`export-ratio-${ar.replace(":", "x")}`} onClick={() => setSelectedRatio(ar)}
                        className={cn("py-1.5 rounded-lg text-xs font-medium transition-all", selectedRatio === ar ? "bg-primary text-white" : "glass text-text-secondary")}>
                        {ar}
                      </button>
                    ))}
                  </div>
                </div>

                {isRendering ? (
                  <div className="space-y-3">
                    <Progress value={renderProgress} variant="gradient" showValue animated label="Rendering..." />
                    <p className="text-xs text-text-muted text-center">Please don&apos;t close this page...</p>
                  </div>
                ) : (
                  <Button variant="primary" className="w-full" onClick={handleRender} leftIcon={<Download className="w-4 h-4" />} id="export-download-btn">
                    Export & Download
                  </Button>
                )}

                <p className="text-xs text-text-muted text-center">
                  {selectedQuality} {selectedFormat} • {selectedRatio} • Saved to cloud automatically
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
