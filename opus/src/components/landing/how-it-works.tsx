"use client";

import { motion } from "motion/react";
import { Upload, Cpu, Download } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    color: "from-primary to-primary-light",
    title: "Upload Your Video",
    description:
      "Drop any long-form video or paste a YouTube, podcast, or stream URL. Supports MP4, MOV, WEBM up to 10GB.",
    details: ["Drag & drop or browse files", "Paste YouTube / stream URLs", "Automatic format detection"],
  },
  {
    number: "02",
    icon: Cpu,
    color: "from-accent to-accent-light",
    title: "AI Processes & Clips",
    description:
      "Our AI analyzes speech, emotions, and visuals to detect the most engaging moments and generates your clips automatically.",
    details: ["Viral moment detection", "Smart face tracking & reframe", "Auto captions + AI hooks"],
  },
  {
    number: "03",
    icon: Download,
    color: "from-success to-success-light",
    title: "Edit, Export & Share",
    description:
      "Fine-tune in the editor, choose aspect ratio and quality, then download in one click — directly to your device.",
    details: ["Timeline editing & trimming", "4K MP4/MOV/WEBM export", "Saved to cloud automatically"],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Simple 3-Step Process
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-primary mb-6">
            From Upload to{" "}
            <span className="text-gradient-accent">Viral in Minutes</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            No editing skills needed. Our AI handles everything from analysis to export.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-primary/50 via-accent/50 to-success/50" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Number badge */}
              <div className="text-6xl font-black text-border mb-4 select-none">{step.number}</div>

              {/* Icon circle */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-glow relative z-10`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </div>

              {/* Card */}
              <div className="glass rounded-2xl p-6 w-full">
                <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {step.description}
                </p>
                <ul className="space-y-2">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2 text-sm text-text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-light flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
