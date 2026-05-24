"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Content Creator",
    platform: "TikTok — 2.8M followers",
    avatar: "SC",
    avatarColor: "from-purple-500 to-pink-500",
    quote:
      "ClipForge AI completely transformed my content workflow. I used to spend 4-5 hours editing each video. Now I get 10-12 viral clips in under 10 minutes. My TikTok views went up 340% in just one month.",
    rating: 5,
    metrics: { clips: "150+ clips/mo", growth: "+340% views" },
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "YouTube Educator",
    platform: "YouTube — 890K subscribers",
    avatar: "MR",
    avatarColor: "from-blue-500 to-cyan-500",
    quote:
      "The AI caption system is mind-blowing. The Karaoke style especially — my Shorts retention went from 35% to 78% almost overnight. The viral score feature helped me understand what actually works.",
    rating: 5,
    metrics: { clips: "80+ clips/mo", growth: "+78% retention" },
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Social Media Manager",
    platform: "Agency — 40+ clients",
    avatar: "PS",
    avatarColor: "from-green-500 to-emerald-500",
    quote:
      "We manage content for 40+ brands and ClipForge has become essential. The Business plan's team collaboration and API access let us automate our entire workflow. We've tripled our output without adding headcount.",
    rating: 5,
    metrics: { clips: "500+ clips/mo", growth: "3x output" },
  },
  {
    id: 4,
    name: "Jake Thompson",
    role: "Podcaster & Speaker",
    platform: "Podcast — 120K listeners",
    avatar: "JT",
    avatarColor: "from-orange-500 to-amber-500",
    quote:
      "Turning my 2-hour podcasts into 15-30 second clips used to take my whole day. ClipForge finds the gold nuggets automatically. The speaker detection is eerily accurate — it always knows exactly who to zoom in on.",
    rating: 5,
    metrics: { clips: "60+ clips/mo", growth: "+215% reach" },
  },
  {
    id: 5,
    name: "Amelia Watson",
    role: "Fitness Influencer",
    platform: "Instagram — 1.1M followers",
    avatar: "AW",
    avatarColor: "from-red-500 to-pink-500",
    quote:
      "The auto-reframe feature is worth the price alone. My vertical Reels now look perfect even from my horizontal workout videos. No more manual cropping for 45 different formats.",
    rating: 5,
    metrics: { clips: "120+ clips/mo", growth: "+92% engagement" },
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-[100px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
            Loved by <span className="gradient-text">850,000+</span> Creators
          </h2>
          <p className="text-[#a1a1c0] text-lg">Don't take our word for it — see what creators are saying</p>
        </motion.div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-3xl p-8 md:p-12 border border-white/8 relative"
            >
              <Quote size={40} className="absolute top-8 right-8 text-purple-500/20" />

              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0 text-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-xl font-bold text-white mb-3 mx-auto`}>
                    {t.avatar}
                  </div>
                  <div className="font-semibold text-sm text-white">{t.name}</div>
                  <div className="text-xs text-[#6b6b8a] mb-1">{t.role}</div>
                  <div className="text-[11px] text-purple-400">{t.platform}</div>
                  <div className="flex justify-center gap-0.5 mt-2">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-lg text-[#d1d1e0] leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex gap-4">
                    <div className="glass rounded-xl px-4 py-2 border border-white/5 text-center">
                      <div className="font-bold text-purple-400 text-sm">{t.metrics.clips}</div>
                      <div className="text-[11px] text-[#6b6b8a]">Generated</div>
                    </div>
                    <div className="glass rounded-xl px-4 py-2 border border-white/5 text-center">
                      <div className="font-bold text-green-400 text-sm">{t.metrics.growth}</div>
                      <div className="text-[11px] text-[#6b6b8a]">Results</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all ${
                    i === current ? "w-6 h-2 bg-purple-500" : "w-2 h-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 text-center"
        >
          <div>
            <div className="font-display text-5xl font-extrabold gradient-text mb-1">4.9</div>
            <div className="flex justify-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <div className="text-xs text-[#6b6b8a]">Average rating</div>
          </div>
          <div className="hidden sm:block w-px h-16 bg-white/10" />
          <div>
            <div className="font-display text-5xl font-extrabold gradient-text mb-1">12M+</div>
            <div className="text-sm text-[#a1a1c0] mb-1">Clips generated</div>
            <div className="text-xs text-[#6b6b8a]">And counting</div>
          </div>
          <div className="hidden sm:block w-px h-16 bg-white/10" />
          <div>
            <div className="font-display text-5xl font-extrabold gradient-text mb-1">98%</div>
            <div className="text-sm text-[#a1a1c0] mb-1">Satisfaction rate</div>
            <div className="text-xs text-[#6b6b8a]">From 12K reviews</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
