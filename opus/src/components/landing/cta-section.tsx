"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      {/* Orbs */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/15 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/12 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary-light mb-6">
            Start Today — It&apos;s Free
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            <span className="text-text-primary">Ready to Go</span>
            <br />
            <span className="text-gradient-animated">Viral?</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">
            Join 50,000+ creators who are already using ClipForge AI to turn their long-form content into viral short clips — automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up" id="cta-section-primary">
              <Button
                variant="primary"
                size="xl"
                leftIcon={<Zap className="w-5 h-5" />}
                className="shadow-glow hover:shadow-glow-lg"
              >
                Start Clipping Free
              </Button>
            </Link>
            <Link href="/pricing" id="cta-section-secondary">
              <Button
                variant="ghost"
                size="xl"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                View Pricing
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-text-muted">
            No credit card required &bull; 10 free AI credits on signup &bull; Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
