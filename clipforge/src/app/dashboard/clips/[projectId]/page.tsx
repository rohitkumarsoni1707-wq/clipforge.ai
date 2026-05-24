"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Play, Download, Edit3, Share2, Filter, TrendingUp, Star,
  ChevronLeft, MoreHorizontal, Clock, Zap, Heart, Eye
} from "lucide-react";
import { toast } from "sonner";

const mockClips = [
  {
    id: "c1",
    title: "The moment that changed everything",
    duration: "0:28",
    viralScore: 94,
    engagement: 91,
    hook: 96,
    retention: 89,
    gradient: "from-purple-900/70 to-pink-900/50",
    timeRange: "5:23 - 5:51",
  },
  {
    id: "c2",
    title: "This is why 99% of people fail",
    duration: "0:45",
    viralScore: 89,
    engagement: 87,
    hook: 93,
    retention: 84,
    gradient: "from-blue-900/70 to-purple-900/50",
    timeRange: "12:10 - 12:55",
  },
  {
    id: "c3",
    title: "The secret nobody talks about",
    duration: "0:32",
    viralScore: 85,
    engagement: 82,
    hook: 88,
    retention: 80,
    gradient: "from-green-900/70 to-teal-900/50",
    timeRange: "23:44 - 24:16",
  },
  {
    id: "c4",
    title: "I made $10K doing this one thing",
    duration: "1:02",
    viralScore: 82,
    engagement: 79,
    hook: 86,
    retention: 77,
    gradient: "from-orange-900/70 to-red-900/50",
    timeRange: "34:12 - 35:14",
  },
  {
    id: "c5",
    title: "What nobody tells you about success",
    duration: "0:37",
    viralScore: 78,
    engagement: 75,
    hook: 80,
    retention: 72,
    gradient: "from-pink-900/70 to-rose-900/50",
    timeRange: "45:02 - 45:39",
  },
  {
    id: "c6",
    title: "The truth about building wealth",
    duration: "0:52",
    viralScore: 74,
    engagement: 71,
    hook: 76,
    retention: 68,
    gradient: "from-indigo-900/70 to-blue-900/50",
    timeRange: "58:30 - 59:22",
  },
];

function ScoreMeter({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-[#a1a1c0]">{label}</span>
        <span className={`font-bold ${color}`}>{value}</span>
      </div>
      <div className="progress-bar h-1.5">
        <motion.div
          className="progress-fill h-full rounded-full"
          style={{ background: color.includes("green") ? "#10b981" : color.includes("orange") ? "#f97316" : "#7c3aed" }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
      </div>
    </div>
  );
}

export default function ClipsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const [selectedClip, setSelectedClip] = useState(mockClips[0]);
  const [filter, setFilter] = useState("all");

  const getScoreColor = (s: number) =>
    s >= 90 ? "text-green-400" : s >= 80 ? "text-yellow-400" : s >= 70 ? "text-orange-400" : "text-red-400";

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
      >
        <div>
          <div className="flex items-center gap-2 text-[#6b6b8a] text-sm mb-2">
            <button onClick={() => router.back()} className="hover:text-white transition-colors flex items-center gap-1">
              <ChevronLeft size={14} /> Dashboard
            </button>
            <span>/</span>
            <span className="text-white">Generated Clips</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white">
            How I Built a $10K/Month SaaS
          </h1>
          <div className="flex items-center gap-4 mt-1 text-xs text-[#6b6b8a]">
            <span>YouTube · 1:23:14</span>
            <span>{mockClips.length} clips generated</span>
            <span className="badge badge-green">AI Complete</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-ghost py-2 px-4 rounded-lg text-sm">
            <Download size={15} /> Export All
          </button>
          <button className="btn btn-primary py-2 px-4 rounded-lg text-sm">
            <Share2 size={15} /> Share
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Clips Grid */}
        <div className="xl:col-span-2 space-y-4">
          {/* Filter row */}
          <div className="flex flex-wrap gap-2">
            {["all", "highest score", "shortest", "longest"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  filter === f ? "bg-purple-500 text-white" : "glass border border-white/10 text-[#a1a1c0] hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockClips.map((clip, i) => (
              <motion.div
                key={clip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setSelectedClip(clip)}
                className={`glass-card rounded-xl border cursor-pointer transition-all hover:scale-[1.01] ${
                  selectedClip.id === clip.id
                    ? "border-purple-500/50 ring-1 ring-purple-500/30"
                    : "border-white/5 hover:border-white/15"
                }`}
              >
                {/* Thumbnail */}
                <div className={`relative aspect-video bg-gradient-to-br ${clip.gradient} rounded-t-xl overflow-hidden group`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={20} className="text-white ml-1" />
                    </div>
                  </div>
                  {/* Score badge */}
                  <div className={`absolute top-2 right-2 font-display font-extrabold text-xl ${getScoreColor(clip.viralScore)}`}>
                    {clip.viralScore}
                  </div>
                  {/* Duration */}
                  <div className="absolute bottom-2 left-2 text-xs bg-black/60 px-2 py-0.5 rounded text-white">
                    {clip.duration}
                  </div>
                  {/* Time range */}
                  <div className="absolute bottom-2 right-2 text-xs bg-black/60 px-2 py-0.5 rounded text-[#a1a1c0]">
                    {clip.timeRange}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-medium text-sm text-white mb-3 line-clamp-2">{clip.title}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-3 text-xs text-[#6b6b8a]">
                      <span className="flex items-center gap-1"><Heart size={11} /> {clip.engagement}</span>
                      <span className="flex items-center gap-1"><Eye size={11} /> {clip.retention}</span>
                      <span className="flex items-center gap-1"><Zap size={11} /> {clip.hook}</span>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); router.push(`/editor/${clip.id}`); }}
                        className="p-1.5 rounded-lg hover:bg-purple-500/20 text-[#a1a1c0] hover:text-purple-300 transition-all"
                        title="Edit"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); toast.success("Download started!"); }}
                        className="p-1.5 rounded-lg hover:bg-green-500/20 text-[#a1a1c0] hover:text-green-300 transition-all"
                        title="Download"
                      >
                        <Download size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-[#a1a1c0] transition-all" title="More">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Panel — Viral Score Detail */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedClip.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card rounded-2xl border border-white/8 overflow-hidden sticky top-4"
            >
              {/* Preview */}
              <div className={`aspect-[9/16] bg-black relative w-full max-w-[280px] mx-auto rounded-xl overflow-hidden mt-4 shadow-[0_0_40px_rgba(124,58,237,0.15)] border border-white/10 group`}>
                <video
                  src="https://www.w3schools.com/html/mov_bbb.mp4"
                  className="w-full h-full object-cover"
                  controls
                  poster=""
                />
              </div>

              <div className="p-5 space-y-5">
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1">{selectedClip.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#6b6b8a]">
                    <Clock size={11} /> {selectedClip.duration}
                    <span>·</span>
                    <span>{selectedClip.timeRange}</span>
                  </div>
                </div>

                {/* Viral Score Big */}
                <div className="glass rounded-xl p-4 border border-white/5 text-center">
                  <div className="text-xs text-[#6b6b8a] mb-1">AI Viral Score</div>
                  <div className={`font-display text-5xl font-extrabold ${getScoreColor(selectedClip.viralScore)}`}>
                    {selectedClip.viralScore}
                  </div>
                  <div className="text-xs text-[#6b6b8a] mt-1">out of 100</div>
                </div>

                {/* Score breakdown */}
                <div className="space-y-3">
                  <ScoreMeter value={selectedClip.engagement} label="Engagement" color="text-purple-400" />
                  <ScoreMeter value={selectedClip.hook} label="Hook Strength" color="text-orange-400" />
                  <ScoreMeter value={selectedClip.retention} label="Retention" color="text-green-400" />
                </div>

                {/* AI Suggestion */}
                <div className="glass rounded-xl p-3 border border-yellow-500/20 bg-yellow-500/5">
                  <div className="flex items-start gap-2">
                    <Star size={14} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#d1d1e0] leading-relaxed">
                      Add a hook text overlay in the first 2 seconds to boost retention by ~15%.
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="clip-edit-btn"
                    onClick={() => router.push(`/editor/${selectedClip.id}`)}
                    className="btn btn-primary py-2.5 rounded-xl text-sm"
                  >
                    <Edit3 size={14} /> Edit Clip
                  </button>
                  <button
                    id="clip-download-btn"
                    onClick={() => toast.success("Preparing download...")}
                    className="btn btn-ghost py-2.5 rounded-xl text-sm"
                  >
                    <Download size={14} /> Export
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
