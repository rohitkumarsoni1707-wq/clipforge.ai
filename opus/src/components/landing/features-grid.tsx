"use client";

import { motion } from "motion/react";
import {
  Zap, Captions, ScanFace, Download, Sparkles, Users,
  Scissors, Languages, Palette, BarChart3, Clock, Shield,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    color: "from-primary to-primary-light",
    glow: "rgba(124,58,237,0.3)",
    title: "AI Clip Detection",
    description:
      "Our AI analyzes your video for viral moments, emotional peaks, engaging hooks, and high-retention scenes — automatically.",
  },
  {
    icon: Captions,
    color: "from-accent to-accent-light",
    glow: "rgba(6,182,212,0.3)",
    title: "Smart Auto-Captions",
    description:
      "98% accurate captions with karaoke-style animation, word-by-word effects, glow, bounce, and 10+ customizable styles.",
  },
  {
    icon: ScanFace,
    color: "from-success to-success-light",
    glow: "rgba(16,185,129,0.3)",
    title: "Face Tracking & Reframe",
    description:
      "MediaPipe + OpenCV automatically tracks speakers, crops to 9:16 vertical, and applies cinematic punch-in effects.",
  },
  {
    icon: Download,
    color: "from-warning to-warning-light",
    glow: "rgba(245,158,11,0.3)",
    title: "Multi-Platform Export",
    description:
      "Export to TikTok, YouTube Shorts, Reels, and more. Choose 9:16, 16:9, 1:1, or 4:5. Up to 4K quality MP4/MOV/WEBM.",
  },
  {
    icon: Sparkles,
    color: "from-primary-light to-accent",
    glow: "rgba(168,85,247,0.3)",
    title: "AI Hooks & Titles",
    description:
      "GPT-4o generates viral opening hooks, clickable titles, CTAs, and emoji-enhanced descriptions in seconds.",
  },
  {
    icon: Languages,
    color: "from-accent to-primary",
    glow: "rgba(6,182,212,0.25)",
    title: "Multi-Language Subtitles",
    description:
      "Transcribe in 99 languages, translate to 11 languages including Hindi, Spanish, French, Arabic, Japanese, and Korean.",
  },
  {
    icon: Scissors,
    color: "from-error to-warning",
    glow: "rgba(239,68,68,0.25)",
    title: "Timeline Editor",
    description:
      "Fine-tune clips with our drag-and-drop timeline, adjust subtitle timing, apply transitions, and preview in real-time.",
  },
  {
    icon: Palette,
    color: "from-primary to-success",
    glow: "rgba(124,58,237,0.25)",
    title: "Caption Styling Studio",
    description:
      "Fully customize fonts, colors, shadows, outlines, position, and animation effects with live preview.",
  },
  {
    icon: BarChart3,
    color: "from-success to-accent",
    glow: "rgba(16,185,129,0.25)",
    title: "Virality Score™",
    description:
      "AI rates every clip 0–100 based on engagement factors, hooks, emotional impact, and trending analysis.",
  },
  {
    icon: Clock,
    color: "from-warning to-primary",
    glow: "rgba(245,158,11,0.25)",
    title: "Silence Removal",
    description:
      "Automatically detect and remove silent gaps for tighter, more engaging clips without manual editing.",
  },
  {
    icon: Users,
    color: "from-accent to-success",
    glow: "rgba(6,182,212,0.25)",
    title: "Team Workspaces",
    description:
      "Collaborate with editors, reviewers, and publishers. Share projects, manage permissions, and export together.",
  },
  {
    icon: Shield,
    color: "from-primary-dark to-primary",
    glow: "rgba(109,40,217,0.25)",
    title: "Secure Cloud Storage",
    description:
      "All videos and clips stored securely on Cloudflare R2 with CDN delivery. Your content, always accessible.",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary-light mb-4">
            Everything You Need
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-primary mb-6">
            Powered by{" "}
            <span className="text-gradient-primary">Cutting-Edge AI</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Every feature is designed to save you hours and maximize the viral potential
            of your short-form content.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group glass rounded-2xl p-6 cursor-default hover:border-primary/30 transition-all duration-300"
              style={{
                ["--glow-color" as string]: feature.glow,
              }}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-base font-semibold text-text-primary mb-2 group-hover:text-gradient-primary transition-all">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
