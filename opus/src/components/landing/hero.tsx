"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Link2, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const rotatingWords = ["Viral Clips", "Short Content", "Social Gold", "Revenue Machines"];

export function Hero() {
  const router = useRouter();
  const [wordIndex, setWordIndex] = useState(0);
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!youtubeUrl.trim()) {
      setError("Please paste a YouTube URL first.");
      return;
    }

    if (!youtubeUrl.includes("youtube.com") && !youtubeUrl.includes("youtu.be")) {
      setError("Please enter a valid YouTube video link.");
      return;
    }

    // Save URL to trigger automatic processing inside the dashboard
    localStorage.setItem("pendingYoutubeUrl", youtubeUrl.trim());
    
    // Redirect to authenticated dashboard
    router.push("/dashboard");
  };

  return (
    <section
      id="hero"
      className="relative min-h-[75vh] flex items-center justify-center overflow-hidden py-16"
      aria-label="Hero section"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/8 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "3s" }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs font-semibold text-text-secondary"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary-light" />
          ClipForge AI — Transform Long Videos into Viral Shorts
        </motion.div>

        {/* Dynamic Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight leading-tight"
        >
          <span className="text-text-primary">Turn Long Videos Into</span>
          <br />
          <span className="inline-block relative h-[1.15em] overflow-hidden mt-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-gradient-primary block font-black"
              >
                {rotatingWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        {/* Simplified Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          Paste a YouTube link below. Our advanced AI automatically finds the absolute best highlights, creates attention-grabbing hooks, and renders smart synchronized captions instantly.
        </motion.p>

        {/* Real YouTube paste and Get Clips form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl mx-auto pt-4"
        >
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 glass p-2 rounded-2xl border border-border bg-surface/50">
            <div className="relative flex-1 flex items-center">
              <Link2 className="absolute left-3 w-5 h-5 text-text-muted" />
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="Paste YouTube, podcast, or stream link here..."
                className="w-full bg-transparent pl-10 pr-3 py-2 text-sm text-text-primary placeholder:text-text-muted outline-none focus:ring-0 border-0"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Zap className="w-4 h-4 fill-white" />}
              className="shadow-glow font-bold px-6 py-2.5 rounded-xl shrink-0 sm:w-auto w-full"
            >
              Get Clips
            </Button>
          </form>

          {/* Form Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 justify-center mt-2.5 text-xs text-error font-medium"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Small reassuring text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-xs text-text-muted"
        >
          No credit card required • 10 free trial credits included • Supports up to 4K downloads
        </motion.p>
      </div>
    </section>
  );
}
