"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import {
  Play, Scissors, Sparkles, Download, Zap, Clock, Film,
  CheckCircle, ScanFace, Captions, Volume2, RefreshCw,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const durationOptions = [
  { value: 15, label: "15s" }, { value: 30, label: "30s" }, { value: 60, label: "60s" },
  { value: 90, label: "90s" }, { value: 120, label: "120s" }, { value: 0, label: "Custom" },
];
const aspectRatios = [
  { value: "9:16", label: "9:16", sub: "Shorts/Reels" },
  { value: "16:9", label: "16:9", sub: "YouTube" },
  { value: "1:1", label: "1:1", sub: "Square" },
  { value: "4:5", label: "4:5", sub: "Feed" },
];
const mockClips = [
  { id: "c1", title: "The Future of AI Marketing", duration: "0:58", score: 94, status: "READY" },
  { id: "c2", title: "Why Most Startups Fail", duration: "1:02", score: 87, status: "READY" },
  { id: "c3", title: "Shocking Industry Statistics", duration: "0:45", score: 81, status: "RENDERING" },
  { id: "c4", title: "3 Mistakes That Cost Millions", duration: "1:15", score: 76, status: "READY" },
];

export default function ProjectDetailPage() {
  const params = useParams();
  const [clipCount, setClipCount] = useState(5);
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [selectedRatio, setSelectedRatio] = useState("9:16");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateProgress, setGenerateProgress] = useState(0);
  const [options, setOptions] = useState({
    captions: true, faceTracking: true, silenceRemoval: true, aiHooks: true,
  });

  const handleGenerate = () => {
    setIsGenerating(true);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 6;
      if (p >= 100) { p = 100; clearInterval(iv); setTimeout(() => setIsGenerating(false), 500); }
      setGenerateProgress(Math.min(p, 100));
    }, 400);
  };

  const scoreColor = (s: number) => s >= 80 ? "text-success" : s >= 60 ? "text-warning" : "text-text-muted";

  return (
    <div className="space-y-8">
      {/* Video header */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Video preview */}
        <div className="lg:w-2/3">
          <div className="aspect-video bg-surface-active rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5" />
            <button className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors relative z-10">
              <Play className="w-7 h-7 text-primary-light fill-primary-light" />
            </button>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <Badge variant="processing" dot size="sm">Processing</Badge>
              <span className="bg-black/60 text-white text-xs font-mono px-2 py-1 rounded">1:23:45</span>
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold text-text-primary">Product Launch Webinar 2024</h2>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-text-muted">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />1 hour 23 min</span>
              <span className="flex items-center gap-1"><Film className="w-4 h-4" />1920×1080 • MP4</span>
              <span>2.1 GB • Uploaded 2h ago</span>
            </div>
          </div>
        </div>

        {/* Generate panel */}
        <Card variant="glass" padding="lg" className="lg:w-1/3 space-y-5">
          <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
            <Scissors className="w-5 h-5 text-primary-light" /> Generate Clips
          </h3>

          {/* Clip count */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Number of clips</span>
              <span className="font-bold text-primary-light">{clipCount}</span>
            </div>
            <input
              id="clip-count-slider"
              type="range" min={1} max={12} value={clipCount}
              onChange={(e) => setClipCount(Number(e.target.value))}
              className="w-full accent-violet-500"
            />
            <div className="flex justify-between text-xs text-text-muted"><span>1</span><span>12</span></div>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <span className="text-sm text-text-secondary">Clip Duration</span>
            <div className="grid grid-cols-3 gap-1.5">
              {durationOptions.map((d) => (
                <button
                  key={d.value}
                  id={`duration-${d.value}`}
                  onClick={() => setSelectedDuration(d.value)}
                  className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedDuration === d.value
                      ? "bg-primary text-white"
                      : "glass text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect ratio */}
          <div className="space-y-2">
            <span className="text-sm text-text-secondary">Aspect Ratio</span>
            <div className="grid grid-cols-2 gap-1.5">
              {aspectRatios.map((ar) => (
                <button
                  key={ar.value}
                  id={`ratio-${ar.value.replace(":", "x")}`}
                  onClick={() => setSelectedRatio(ar.value)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-all text-left ${
                    selectedRatio === ar.value
                      ? "bg-primary/15 border border-primary/40 text-primary-light"
                      : "glass text-text-secondary hover:text-text-primary"
                  }`}
                >
                  <div className="font-bold">{ar.label}</div>
                  <div className="text-text-muted text-[10px]">{ar.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* AI Options */}
          <div className="space-y-2">
            <span className="text-sm text-text-secondary">AI Features</span>
            {[
              { key: "captions", icon: Captions, label: "Smart Captions" },
              { key: "faceTracking", icon: ScanFace, label: "Face Tracking" },
              { key: "silenceRemoval", icon: Volume2, label: "Silence Removal" },
              { key: "aiHooks", icon: Sparkles, label: "AI Hooks & Titles" },
            ].map(({ key, icon: Icon, label }) => (
              <label key={key} className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2 text-sm text-text-secondary">
                  <Icon className="w-4 h-4" /> {label}
                </span>
                <div
                  onClick={() => setOptions((o) => ({ ...o, [key]: !o[key as keyof typeof o] }))}
                  className={`w-10 h-5 rounded-full transition-all relative ${
                    options[key as keyof typeof options] ? "bg-primary" : "bg-surface-hover"
                  }`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                    options[key as keyof typeof options] ? "left-5" : "left-0.5"
                  }`} />
                </div>
              </label>
            ))}
          </div>

          {/* Generate button */}
          {isGenerating ? (
            <div className="space-y-2">
              <Progress value={generateProgress} variant="gradient" showValue animated />
              <p className="text-xs text-text-muted text-center">Detecting viral moments...</p>
            </div>
          ) : (
            <Button
              variant="primary"
              className="w-full"
              onClick={handleGenerate}
              leftIcon={<Zap className="w-4 h-4" />}
              id="generate-clips-btn"
            >
              Generate {clipCount} Clips
            </Button>
          )}
        </Card>
      </div>

      {/* Generated clips */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-text-primary">Generated Clips ({mockClips.length})</h3>
          <Button variant="ghost" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>Refresh</Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockClips.map((clip) => (
            <Card key={clip.id} variant="glass" padding="none" className="overflow-hidden group" id={`clip-${clip.id}`}>
              <div className="aspect-[9/16] bg-surface-active relative flex items-center justify-center">
                <Play className="w-8 h-8 text-text-muted group-hover:text-primary-light transition-colors" />
                <div className="absolute top-2 right-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full glass ${scoreColor(clip.score)}`}>
                    {clip.score}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 text-xs bg-black/60 text-white rounded px-1.5 py-0.5 font-mono">
                  {clip.duration}
                </div>
              </div>
              <div className="p-3 space-y-2">
                <p className="text-xs font-medium text-text-primary truncate">{clip.title}</p>
                <div className="flex gap-2">
                  <a href={`/editor/${clip.id}`}>
                    <Button variant="secondary" size="icon-sm" id={`edit-clip-${clip.id}`}><Scissors className="w-3.5 h-3.5" /></Button>
                  </a>
                  <Button variant="secondary" size="icon-sm" id={`download-clip-${clip.id}`}><Download className="w-3.5 h-3.5" /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
