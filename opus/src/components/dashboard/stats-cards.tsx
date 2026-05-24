"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import {
  Upload,
  Film,
  Database,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

/* ── Stat Card Type ── */
interface StatCard {
  id: string;
  title: string;
  value: string | number;
  icon: FC<{ className?: string }>;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  subtitle?: string;
  progress?: number;
  progressLabel?: string;
  actionLabel?: string;
  actionHref?: string;
  gradient: string;
}

/* ── Mock Stats Data ── */
const stats: StatCard[] = [
  {
    id: "total-videos",
    title: "Total Videos",
    value: 24,
    icon: Upload,
    change: "+12%",
    changeType: "positive",
    subtitle: "this month",
    gradient: "from-primary/20 to-primary-light/10",
  },
  {
    id: "generated-clips",
    title: "Generated Clips",
    value: 156,
    icon: Film,
    change: "+8%",
    changeType: "positive",
    subtitle: "this month",
    gradient: "from-accent/20 to-accent-light/10",
  },
  {
    id: "storage-used",
    title: "Storage Used",
    value: "4.2 GB",
    icon: Database,
    progress: 42,
    progressLabel: "4.2 / 10 GB",
    gradient: "from-success/20 to-success-light/10",
  },
  {
    id: "ai-credits",
    title: "AI Credits",
    value: 247,
    icon: Sparkles,
    subtitle: "remaining",
    actionLabel: "Upgrade",
    actionHref: "/billing",
    gradient: "from-warning/20 to-warning-light/10",
  },
];

/* ── Animation Variants ── */
const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/**
 * StatsCards — 4-card overview row with animated counters, progress bars,
 * and gradient icon backgrounds
 */
const StatsCards: FC = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.id}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="glass rounded-2xl p-5 flex flex-col gap-4 group cursor-default"
          >
            {/* Top Row: Icon + Change Badge */}
            <div className="flex items-start justify-between">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient}`}
              >
                <Icon className="w-5 h-5 text-text-primary" />
              </div>

              {stat.change && (
                <span
                  className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                    stat.changeType === "positive"
                      ? "bg-success-muted text-success-light"
                      : stat.changeType === "negative"
                      ? "bg-error-muted text-error-light"
                      : "bg-surface-hover text-text-secondary"
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </span>
              )}
            </div>

            {/* Value */}
            <div>
              <motion.p
                className="text-2xl font-bold text-text-primary tracking-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {stat.value}
              </motion.p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm text-text-muted">{stat.title}</span>
                {stat.subtitle && (
                  <span className="text-xs text-text-muted">• {stat.subtitle}</span>
                )}
              </div>
            </div>

            {/* Progress Bar (for storage) */}
            {stat.progress !== undefined && (
              <div className="space-y-1">
                <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.progress}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                  />
                </div>
                {stat.progressLabel && (
                  <p className="text-xs text-text-muted font-mono">
                    {stat.progressLabel}
                  </p>
                )}
              </div>
            )}

            {/* Action Link (for credits) */}
            {stat.actionLabel && stat.actionHref && (
              <Link
                href={stat.actionHref}
                className="flex items-center gap-1 text-xs font-medium text-primary-light hover:text-primary transition-colors"
              >
                {stat.actionLabel}
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default StatsCards;
