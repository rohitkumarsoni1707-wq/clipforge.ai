"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Plus, TrendingUp, Film, Clock, Zap, Upload, ChevronRight,
  Play, MoreHorizontal, Star, BarChart3, CheckCircle, Loader2
} from "lucide-react";

const recentProjects = [
  {
    id: "p1",
    title: "How I Built a $10K/Month SaaS",
    source: "youtube",
    thumbnail: null,
    duration: "1:23:14",
    clips: 8,
    status: "done",
    createdAt: "2 hours ago",
    viralScore: 94,
  },
  {
    id: "p2",
    title: "Morning Routine That Changed My Life",
    source: "upload",
    thumbnail: null,
    duration: "18:40",
    clips: 5,
    status: "processing",
    createdAt: "5 hours ago",
    viralScore: null,
  },
  {
    id: "p3",
    title: "Productivity Secrets of Top CEOs",
    source: "youtube",
    thumbnail: null,
    duration: "45:22",
    clips: 11,
    status: "done",
    createdAt: "Yesterday",
    viralScore: 87,
  },
  {
    id: "p4",
    title: "Full Python Course 2024",
    source: "upload",
    thumbnail: null,
    duration: "3:12:05",
    clips: 12,
    status: "done",
    createdAt: "3 days ago",
    viralScore: 78,
  },
];

const stats = [
  { label: "Total Clips", value: "36", change: "+12 this week", icon: Film, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Credits Used", value: "40/100", change: "60 remaining", icon: Zap, color: "text-orange-400", bg: "bg-orange-500/10" },
  { label: "Avg Viral Score", value: "86", change: "+4 vs last week", icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/10" },
  { label: "Total Watch Time", value: "14.2h", change: "Saved this month", icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10" },
];

const quickActions = [
  { href: "/dashboard/new?mode=upload", icon: Upload, label: "Upload Video", desc: "MP4, MOV, AVI up to 10GB", color: "border-purple-500/30 hover:bg-purple-500/10" },
  { href: "/dashboard/new?mode=youtube", icon: Play, label: "YouTube Link", desc: "Paste any YouTube URL", color: "border-red-500/30 hover:bg-red-500/10" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white">
            Welcome back, Creator! 👋
          </h1>
          <p className="text-[#a1a1c0] text-sm mt-1">
            Ready to create your next viral clip?
          </p>
        </div>
        <Link
          href="/dashboard/new"
          id="dashboard-new-project"
          className="btn btn-primary py-2.5 px-5 rounded-xl text-sm flex-shrink-0"
        >
          <Plus size={16} />
          New Project
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map(({ label, value, change, icon: Icon, color, bg }) => (
          <div key={label} className="glass-card rounded-xl p-5 border border-white/5 hover:border-white/10 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon size={18} className={color} />
              </div>
              <BarChart3 size={14} className="text-[#6b6b8a]" />
            </div>
            <div className="font-display text-2xl font-extrabold text-white mb-1">{value}</div>
            <div className="text-xs text-[#6b6b8a]">{label}</div>
            <div className={`text-xs mt-1 ${color}`}>{change}</div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <h2 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider text-[#6b6b8a]">
          Start a New Project
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickActions.map(({ href, icon: Icon, label, desc, color }) => (
            <Link
              key={href}
              href={href}
              className={`glass-card rounded-xl p-5 border ${color} flex items-center gap-4 group transition-all duration-200`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={22} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm">{label}</div>
                <div className="text-xs text-[#6b6b8a] mt-0.5">{desc}</div>
              </div>
              <ChevronRight size={16} className="text-[#6b6b8a] group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" />
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-white text-sm uppercase tracking-wider text-[#6b6b8a]">
            Recent Projects
          </h2>
          <Link href="/dashboard/projects" className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
            View all <ChevronRight size={12} />
          </Link>
        </div>

        <div className="space-y-3">
          {recentProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
              className="glass-card rounded-xl p-4 border border-white/5 hover:border-white/10 flex items-center gap-4 group transition-all cursor-pointer"
              onClick={() => { window.location.href = `/dashboard/clips/${project.id}`; }}
            >
              {/* Thumbnail */}
              <div className="w-20 h-12 rounded-lg bg-gradient-to-br from-purple-900/60 to-pink-900/40 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                <Play size={16} className="text-white/60" />
                <div className="absolute bottom-1 right-1 text-[9px] bg-black/60 px-1 rounded text-white">
                  {project.duration}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-white truncate mb-1">{project.title}</div>
                <div className="flex items-center gap-3 text-xs text-[#6b6b8a]">
                  <span className={`capitalize badge ${project.source === "youtube" ? "badge-blue" : "badge-purple"}`}>
                    {project.source}
                  </span>
                  <span>{project.clips} clips</span>
                  <span>{project.createdAt}</span>
                </div>
              </div>

              {/* Status + Score */}
              <div className="flex items-center gap-3 flex-shrink-0">
                {project.status === "processing" ? (
                  <div className="flex items-center gap-1.5 text-xs text-orange-400">
                    <Loader2 size={12} className="animate-spin" />
                    Processing
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-green-400">
                    <CheckCircle size={12} />
                    Done
                  </div>
                )}
                {project.viralScore && (
                  <div className={`font-bold text-sm ${project.viralScore >= 90 ? "text-green-400" : project.viralScore >= 80 ? "text-yellow-400" : "text-orange-400"}`}>
                    {project.viralScore}
                  </div>
                )}
                <button className="p-1.5 rounded-lg hover:bg-white/10 text-[#6b6b8a] opacity-0 group-hover:opacity-100 transition-all">
                  <MoreHorizontal size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
