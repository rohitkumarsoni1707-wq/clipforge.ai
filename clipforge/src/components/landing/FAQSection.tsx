"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "What video formats does ClipForge AI support?",
    a: "ClipForge supports MP4, MOV, AVI, MKV, and WebM uploads. You can also paste YouTube, Vimeo, or Loom links directly — our system will fetch and process them automatically.",
  },
  {
    q: "How does the AI detect viral moments?",
    a: "Our multi-model AI pipeline uses OpenAI Whisper for transcription, GPT-4o for content analysis, and specialized models for audio energy, face detection, and engagement prediction. It detects hooks, emotional peaks, silence gaps, speaker changes, and trending patterns simultaneously.",
  },
  {
    q: "How long does processing take?",
    a: "Most videos under 30 minutes are processed in 2-5 minutes. Longer videos (1-2 hours) typically take 8-15 minutes. Pro and Business users get priority GPU allocation for faster processing.",
  },
  {
    q: "Can I use ClipForge without creating an account?",
    a: "Yes! Guest mode lets you upload one video and generate up to 3 clips without signing up. Your project is saved for 24 hours. Sign up free to get 100 credits/month and permanent project storage.",
  },
  {
    q: "What is an 'AI credit'?",
    a: "Credits are consumed for AI processing tasks. Generating clips from a 10-minute video uses approximately 10 credits. Transcription, viral scoring, and thumbnail generation each use 1-3 credits. Editing and exports are free and don't use credits.",
  },
  {
    q: "Can I add my own branding?",
    a: "Pro plan users can remove the ClipForge watermark. Business plan users get the full Brand Kit — upload your logo, set colors and fonts, and all exports will automatically include your branding.",
  },
  {
    q: "Does it support languages other than English?",
    a: "Yes! ClipForge supports 30+ languages for transcription and captions including Spanish, French, German, Hindi, Portuguese, Japanese, Korean, and more. Auto-translation is available on Pro and Business plans.",
  },
  {
    q: "Can I edit the generated clips?",
    a: "Absolutely. Every generated clip opens in our full professional timeline editor. You can trim, split, add effects, change captions, adjust audio, apply transitions, and much more — all in the browser.",
  },
  {
    q: "What export quality is available?",
    a: "Free: up to 720p. Pro: up to 4K/60fps. Business: 4K/60fps with custom bitrate control. All plans support MP4, MOV, and WebM output formats.",
  },
  {
    q: "Is there an API available?",
    a: "Yes, Business plan subscribers get full REST API access with webhooks for automating your entire clip generation workflow. Documentation is available at docs.clipforge.ai.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-[#a1a1c0] text-lg">Everything you need to know about ClipForge AI</p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`glass-card rounded-xl border overflow-hidden transition-all duration-300 ${
                openIndex === i ? "border-purple-500/30" : "border-white/5"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/2 transition-colors"
                id={`faq-${i}`}
              >
                <span className="font-medium text-white text-sm md:text-base pr-4">{faq.q}</span>
                <span className="flex-shrink-0 text-[#6b6b8a]">
                  {openIndex === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-sm text-[#a1a1c0] leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-[#a1a1c0] mb-4">Still have questions?</p>
          <a
            href="mailto:support@clipforge.ai"
            className="btn btn-ghost inline-flex"
          >
            Contact Support
          </a>
        </motion.div>
      </div>
    </section>
  );
}
