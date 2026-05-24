"use client";

import { motion } from "framer-motion";
import {
  Zap, Captions, Wand2, BarChart3, Download, Layers,
  Clock, Globe, Shield, Cpu, TrendingUp, Video
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "AI Viral Detection",
    description: "Our AI scans your video to detect hooks, emotional peaks, and viral moments that drive engagement.",
    color: "from-purple-500/20 to-violet-500/10",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
    badge: "Core AI",
  },
  {
    icon: Captions,
    title: "Animated Captions",
    description: "8 stunning caption styles including Karaoke, TikTok, Viral, and Cinematic with word-by-word animation.",
    color: "from-pink-500/20 to-rose-500/10",
    border: "border-pink-500/20",
    iconColor: "text-pink-400",
    badge: "Popular",
  },
  {
    icon: Wand2,
    title: "Auto Reframe",
    description: "AI tracks faces and speakers, auto-reframing content for 9:16, 16:9, 1:1, and 4:5 aspect ratios.",
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
    badge: null,
  },
  {
    icon: BarChart3,
    title: "Viral Score System",
    description: "Every clip gets an AI-powered viral score: engagement, hook strength, retention prediction, and trending potential.",
    color: "from-green-500/20 to-emerald-500/10",
    border: "border-green-500/20",
    iconColor: "text-green-400",
    badge: "AI Powered",
  },
  {
    icon: Layers,
    title: "Professional Editor",
    description: "Full timeline editor with multi-track support, effects, transitions, keyframes, and precise trimming.",
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-500/20",
    iconColor: "text-orange-400",
    badge: null,
  },
  {
    icon: Download,
    title: "Instant Export",
    description: "Export in MP4, MOV, or WEBM at up to 4K/60fps with custom bitrate settings. Download instantly.",
    color: "from-teal-500/20 to-cyan-500/10",
    border: "border-teal-500/20",
    iconColor: "text-teal-400",
    badge: null,
  },
  {
    icon: Globe,
    title: "Multi-Language",
    description: "AI captions in 30+ languages with automatic translation and speaker detection.",
    color: "from-indigo-500/20 to-blue-500/10",
    border: "border-indigo-500/20",
    iconColor: "text-indigo-400",
    badge: null,
  },
  {
    icon: Clock,
    title: "Batch Processing",
    description: "Process multiple videos simultaneously with our background job queue. No more waiting.",
    color: "from-fuchsia-500/20 to-purple-500/10",
    border: "border-fuchsia-500/20",
    iconColor: "text-fuchsia-400",
    badge: null,
  },
  {
    icon: TrendingUp,
    title: "AI Thumbnail & Titles",
    description: "Auto-generate viral thumbnails, catchy titles, hashtags, and descriptions optimized for each platform.",
    color: "from-red-500/20 to-pink-500/10",
    border: "border-red-500/20",
    iconColor: "text-red-400",
    badge: "Beta",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 border border-purple-500/20">
            <Cpu size={12} className="text-purple-400" />
            <span className="text-xs font-medium text-[#a1a1c0]">Powered by GPT-4o, Whisper & Gemini</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Everything You Need to Go{" "}
            <span className="gradient-text">Viral</span>
          </h2>
          <p className="text-lg text-[#a1a1c0] max-w-2xl mx-auto leading-relaxed">
            ClipForge AI packs professional-grade tools into one seamless platform — no editing experience required.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`relative glass-card rounded-2xl p-6 border ${feature.border} group hover:shadow-card-hover transition-all duration-300 cursor-default overflow-hidden`}
            >
              {/* Gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon size={20} />
                  </div>
                  {feature.badge && (
                    <span className="badge badge-purple text-[10px]">{feature.badge}</span>
                  )}
                </div>
                <h3 className="font-semibold text-white text-base mb-2">{feature.title}</h3>
                <p className="text-sm text-[#a1a1c0] leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Workflow showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 glass-card rounded-3xl p-8 md:p-12 border border-white/5"
        >
          <div className="text-center mb-10">
            <h3 className="font-display text-3xl font-bold mb-3">How It Works</h3>
            <p className="text-[#a1a1c0]">From upload to viral in 3 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

            {[
              {
                step: "01",
                icon: Video,
                title: "Upload or Paste URL",
                desc: "Drop your video file or paste a YouTube/Vimeo link. Supports MP4, MOV, AVI up to 10GB.",
                color: "from-purple-500 to-violet-500",
              },
              {
                step: "02",
                icon: Cpu,
                title: "AI Processes & Clips",
                desc: "Our AI transcribes, analyzes, scores, and automatically cuts the best viral moments.",
                color: "from-pink-500 to-rose-500",
              },
              {
                step: "03",
                icon: Download,
                title: "Edit & Export",
                desc: "Fine-tune in the timeline editor, add captions, apply effects, and export in any format.",
                color: "from-orange-500 to-amber-500",
              },
            ].map(({ step, icon: Icon, title, desc, color }) => (
              <div key={step} className="text-center relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 shadow-glow-purple`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-xs font-bold text-purple-400 mb-2 tracking-widest">{step}</div>
                <h4 className="font-semibold text-white mb-2">{title}</h4>
                <p className="text-sm text-[#a1a1c0] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
