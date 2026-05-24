"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Zap, Star, TrendingUp, Sparkles } from "lucide-react";
import { useRef } from "react";

const floatingStats = [
  { label: "Clips Generated", value: "12M+" },
  { label: "Active Creators", value: "850K+" },
  { label: "Hours Saved", value: "2.4M+" },
  { label: "Viral Rate", value: "73%" },
];

const badges = [
  { icon: Star, text: "4.9/5 Rating" },
  { icon: TrendingUp, text: "#1 AI Clipper" },
  { icon: Zap, text: "10x Faster" },
];

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-pink-600/8 blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-violet-600/8 blur-[80px]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 border border-purple-500/30"
        >
          <Sparkles size={12} className="text-yellow-400" />
          <span className="text-xs font-medium text-[#a1a1c0]">
            New: AI Viral Score & Auto-Reframe
          </span>
          <span className="badge badge-purple text-[10px]">NEW</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
        >
          Turn Long Videos Into{" "}
          <span className="relative">
            <span className="gradient-text">Viral Clips</span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            />
          </span>
          <br />
          <span className="text-white">In Seconds with AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-xl text-[#a1a1c0] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          ClipForge AI automatically detects your best moments, adds stunning captions,
          and exports optimized clips for TikTok, Instagram Reels & YouTube Shorts.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="/signup"
            id="hero-cta-primary"
            className="btn btn-primary text-base px-8 py-3.5 rounded-xl group"
          >
            <Zap size={18} />
            Start Clipping Free
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#demo"
            id="hero-cta-demo"
            className="btn btn-ghost text-base px-8 py-3.5 rounded-xl group"
          >
            <Play size={16} className="text-purple-400" />
            Watch Demo
          </a>
        </motion.div>

        {/* Social Proof Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          {badges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-1.5 text-xs text-[#a1a1c0]">
              <Icon size={12} className="text-yellow-400" />
              <span>{text}</span>
            </div>
          ))}
          <div className="flex items-center gap-1 text-xs text-[#a1a1c0]">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border border-[#0a0a0f] text-[8px] flex items-center justify-center font-bold">
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="ml-1">850K+ creators</span>
          </div>
        </motion.div>

        {/* Hero Video / Demo */}
        <motion.div
          id="demo"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow behind card */}
          <div className="absolute -inset-4 bg-purple-600/10 rounded-3xl blur-3xl" />

          <div className="relative glass-card rounded-2xl border border-white/10 overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 mx-4">
                <div className="glass rounded-md px-3 py-1 text-[11px] text-[#6b6b8a] w-fit mx-auto">
                  clipforge.ai/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Preview */}
            <DashboardPreview />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-20"
        >
          {floatingStats.map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="font-display text-3xl font-extrabold gradient-text mb-1">{value}</div>
              <div className="text-xs text-[#6b6b8a]">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <div className="bg-[#0d0d1a] p-4 grid grid-cols-12 gap-3 min-h-[420px]">
      {/* Sidebar preview */}
      <div className="col-span-2 bg-white/3 rounded-xl p-2 space-y-1 hidden sm:block">
        {["Dashboard", "Projects", "Clips", "Analytics"].map((item, i) => (
          <div
            key={item}
            className={`rounded-lg px-2 py-1.5 text-[10px] font-medium ${
              i === 0 ? "bg-purple-500/20 text-purple-300" : "text-[#6b6b8a]"
            }`}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="col-span-12 sm:col-span-10 space-y-3">
        {/* Upload bar */}
        <div className="glass rounded-xl p-3 border border-purple-500/20 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-semibold text-white mb-1">Paste YouTube link or upload video</div>
            <div className="h-1.5 bg-purple-500/30 rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "68%" }}
                transition={{ delay: 1, duration: 1.5 }}
              />
            </div>
          </div>
          <div className="text-[10px] text-purple-400 font-semibold">68%</div>
        </div>

        {/* Clip cards */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { score: 94, label: "Hook Moment", duration: "0:28" },
            { score: 87, label: "Viral Scene", duration: "0:45" },
            { score: 79, label: "Best Quote", duration: "0:32" },
          ].map(({ score, label, duration }) => (
            <div key={label} className="glass-card rounded-xl p-2 border border-white/5">
              <div className="aspect-video bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-lg mb-2 flex items-center justify-center relative overflow-hidden">
                <Play size={16} className="text-white/60" />
                <div className="absolute bottom-1 right-1 text-[9px] bg-black/60 px-1 rounded text-white">{duration}</div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#a1a1c0]">{label}</span>
                <span
                  className={`text-[10px] font-bold ${
                    score >= 90 ? "text-green-400" : score >= 80 ? "text-yellow-400" : "text-orange-400"
                  }`}
                >
                  {score}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Caption styles row */}
        <div className="grid grid-cols-4 gap-2">
          {["Karaoke", "Viral", "TikTok", "Cinematic"].map((style, i) => (
            <div
              key={style}
              className={`glass-card rounded-lg p-2 border text-center ${
                i === 0 ? "border-purple-500/40 bg-purple-500/10" : "border-white/5"
              }`}
            >
              <div className="aspect-square bg-black rounded mb-1 flex items-center justify-center">
                <span className="text-[8px] font-bold text-white opacity-70">{style}</span>
              </div>
              <div className="text-[9px] text-[#a1a1c0]">{style}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
