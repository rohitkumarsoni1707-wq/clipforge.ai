"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle, Zap, Brain, Scissors, Captions, TrendingUp, ChevronRight } from "lucide-react";

const processingSteps = [
  { id: "upload", icon: Zap, label: "Uploading & Validating", desc: "Processing your video file", duration: 1500 },
  { id: "transcribe", icon: Brain, label: "AI Transcription", desc: "Whisper AI is transcribing speech", duration: 3000 },
  { id: "analyze", icon: TrendingUp, label: "Analyzing Content", desc: "Detecting viral moments & hooks", duration: 2500 },
  { id: "clip", icon: Scissors, label: "Generating Clips", desc: "Cutting top moments into clips", duration: 2000 },
  { id: "caption", icon: Captions, label: "Adding Captions", desc: "Generating animated subtitles", duration: 1500 },
  { id: "score", icon: TrendingUp, label: "Computing Viral Scores", desc: "AI scoring engagement potential", duration: 1000 },
];

export default function ProcessingPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let step = 0;
    const advance = () => {
      if (step < processingSteps.length) {
        const delay = processingSteps[step].duration;
        setTimeout(() => {
          step++;
          setCurrentStep(step);
          if (step < processingSteps.length) advance();
          else setDone(true);
        }, delay);
      }
    };
    advance();
  }, []);

  const progress = Math.round((currentStep / processingSteps.length) * 100);

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-3xl p-10 border border-white/8 w-full"
      >
        {/* Animated Logo */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-purple-600/20 animate-ping" />
          <div className="relative w-24 h-24 rounded-full gradient-primary flex items-center justify-center shadow-glow-purple">
            {done ? (
              <CheckCircle size={40} className="text-white" />
            ) : (
              <Brain size={40} className="text-white animate-pulse" />
            )}
          </div>
        </div>

        {done ? (
          <>
            <h2 className="font-display text-3xl font-extrabold text-white mb-3">
              Your Clips Are Ready! 🎉
            </h2>
            <p className="text-[#a1a1c0] mb-8">
              AI generated 8 viral clips with captions and viral scores
            </p>
            <button
              id="view-clips-btn"
              onClick={() => router.push(`/dashboard/clips/${unwrappedParams.id}`)}
              className="btn btn-primary py-3.5 px-10 rounded-xl text-base"
            >
              View Clips <ChevronRight size={16} />
            </button>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl font-extrabold text-white mb-2">
              AI is Working its Magic
            </h2>
            <p className="text-[#a1a1c0] text-sm mb-8">
              Sit back while our AI finds your best viral moments
            </p>

            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-[#6b6b8a] mb-2">
                <span>Processing...</span>
                <span>{progress}%</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Steps */}
            <div className="space-y-3 text-left">
              {processingSteps.map((step, i) => {
                const isPast = i < currentStep;
                const isCurrent = i === currentStep;
                const isFuture = i > currentStep;
                return (
                  <motion.div
                    key={step.id}
                    animate={{ opacity: isFuture ? 0.4 : 1 }}
                    className="flex items-center gap-3 py-2"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isPast ? "bg-green-500/20" : isCurrent ? "gradient-primary" : "bg-white/5"
                    }`}>
                      {isPast ? (
                        <CheckCircle size={16} className="text-green-400" />
                      ) : isCurrent ? (
                        <Loader2 size={16} className="text-white animate-spin" />
                      ) : (
                        <step.icon size={16} className="text-[#6b6b8a]" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className={`text-sm font-medium ${isPast ? "text-green-400" : isCurrent ? "text-white" : "text-[#6b6b8a]"}`}>
                        {step.label}
                      </div>
                      {isCurrent && <div className="text-xs text-[#a1a1c0]">{step.desc}</div>}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
