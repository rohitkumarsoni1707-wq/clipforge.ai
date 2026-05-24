"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Play } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl p-12 md:p-20 text-center"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-violet-900/40 to-pink-900/30" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyLTZ2Nmg2di02aC02em0tNiA2djZoNnYtNmgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

          {/* Glowing orbs */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-purple-600/30 rounded-full blur-[80px]" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-pink-600/20 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 border border-purple-500/30"
            >
              <Zap size={12} className="text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-medium text-[#d1d1e0]">Join 850K+ creators</span>
            </motion.div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Ready to Go
              <br />
              <span className="gradient-text animate-gradient">Viral Today?</span>
            </h2>

            <p className="text-lg text-[#d1d1e0] max-w-xl mx-auto mb-10 leading-relaxed">
              Start with 100 free credits. No credit card required.
              Your first viral clip is just minutes away.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                id="cta-bottom-primary"
                className="btn btn-primary text-base px-10 py-4 rounded-xl group shadow-glow-purple animate-pulse-glow"
              >
                <Zap size={18} />
                Start Clipping Free
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                id="cta-bottom-guest"
                className="btn btn-ghost text-base px-8 py-4 rounded-xl"
              >
                <Play size={16} />
                Try as Guest
              </Link>
            </div>

            <p className="text-xs text-[#6b6b8a] mt-6">
              ✓ No credit card &nbsp;&nbsp; ✓ Free forever plan &nbsp;&nbsp; ✓ Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
