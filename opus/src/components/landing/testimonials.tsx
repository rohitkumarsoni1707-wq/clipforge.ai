"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { getInitials } from "@/lib/utils";

const testimonials = [
  {
    name: "Marcus Johnson",
    role: "YouTube Creator • 1.2M Subscribers",
    quote:
      "ClipForge AI cut my editing time from 8 hours to 20 minutes. The AI captions are insanely accurate and the virality scores actually helped me pick the right clips. My Shorts views tripled in a month.",
    rating: 5,
    color: "from-primary to-primary-light",
  },
  {
    name: "Priya Sharma",
    role: "Podcast Host & Content Strategist",
    quote:
      "I repurpose every episode into 8-10 clips automatically. The Hindi subtitle translation is perfect, which helped me reach a massive new audience. This tool is genuinely life-changing for creators.",
    rating: 5,
    color: "from-accent to-accent-light",
  },
  {
    name: "Alex Rivera",
    role: "Digital Marketing Agency Owner",
    quote:
      "We handle 50+ clients and ClipForge's batch processing is a lifesaver. The face tracking and 9:16 reframing works better than anything else I've tried. Client retention went up 40%.",
    rating: 5,
    color: "from-success to-success-light",
  },
  {
    name: "Sarah Kim",
    role: "TikTok Educator • 800K Followers",
    quote:
      "The AI hook suggestions are pure gold. I use them as starting points and the CTR on my educational content doubled after switching to ClipForge. The karaoke captions are my favorite feature.",
    rating: 5,
    color: "from-warning to-warning-light",
  },
  {
    name: "David Chen",
    role: "Livestream Gamer & Content Creator",
    quote:
      "Turning 4-hour streams into clip highlights used to take my whole day. Now ClipForge does it overnight and I just review and download. The gaming moment detection is surprisingly accurate.",
    rating: 5,
    color: "from-primary-light to-accent",
  },
  {
    name: "Fatima Al-Hassan",
    role: "Business Coach & Speaker",
    quote:
      "My webinars are finally getting traction on social media. The AI finds the most impactful moments I didn't even realize were that good. Arabic subtitle support works flawlessly.",
    rating: 5,
    color: "from-error to-warning",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary-light mb-4">
            Loved by Creators
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
            Trusted by{" "}
            <span className="text-gradient-primary">50,000+ Creators</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Join the community of podcasters, educators, streamers, and marketers who grow faster with AI.
          </p>
        </motion.div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/20 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-warning fill-warning" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-text-secondary text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {getInitials(t.name)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">{t.name}</div>
                  <div className="text-xs text-text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
