"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { Loader2, Clock, CheckCircle2 } from "lucide-react";

/* ── Processing Item Type ── */
interface ProcessingItem {
  id: string;
  title: string;
  progress: number;
  estimatedTime: string;
  status: string;
}

interface ProcessingQueueProps {
  className?: string;
}

/* ── Mock Queue Data ── */
const mockQueue: ProcessingItem[] = [
  {
    id: "q-1",
    title: "Podcast Episode #45",
    progress: 67,
    estimatedTime: "~3 min",
    status: "Analyzing scenes",
  },
  {
    id: "q-2",
    title: "Product Demo Video",
    progress: 23,
    estimatedTime: "~8 min",
    status: "Transcribing audio",
  },
];

/**
 * ProcessingQueue — Sidebar widget showing currently-processing videos
 * with animated progress bars and ETA
 */
const ProcessingQueue: FC<ProcessingQueueProps> = ({ className = "" }) => {
  return (
    <div className={className}>
      <h2 className="text-base font-semibold text-text-primary mb-4">
        Processing Queue
      </h2>

      {mockQueue.length === 0 ? (
        <div className="glass rounded-xl p-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-text-muted mx-auto mb-2" />
          <p className="text-sm text-text-muted">No videos processing</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mockQueue.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="glass rounded-xl p-4 space-y-3"
            >
              {/* Title & Status */}
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    {item.status}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 + index * 0.1 }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span className="font-mono">{item.progress}%</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.estimatedTime}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProcessingQueue;
