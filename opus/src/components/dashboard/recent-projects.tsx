"use client";

import { type FC } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Play, Clock, Calendar, Film, ArrowRight, FolderOpen } from "lucide-react";

/* ── Project Types ── */
type ProjectStatus = "uploading" | "processing" | "ready" | "failed";

interface Project {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  createdAt: string;
  status: ProjectStatus;
  clipsCount: number;
}

interface RecentProjectsProps {
  className?: string;
}

/* ── Status Badge Config ── */
const statusConfig: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  uploading: {
    label: "Uploading",
    className: "bg-warning-muted text-warning-light",
  },
  processing: {
    label: "Processing",
    className: "bg-accent-muted text-accent-light status-processing",
  },
  ready: {
    label: "Ready",
    className: "bg-success-muted text-success-light",
  },
  failed: {
    label: "Failed",
    className: "bg-error-muted text-error-light",
  },
};

/* ── Mock Projects ── */
const mockProjects: Project[] = [
  {
    id: "proj-1",
    title: "How AI is Changing Content Creation",
    thumbnail: "",
    duration: "24:35",
    createdAt: "2 hours ago",
    status: "ready",
    clipsCount: 8,
  },
  {
    id: "proj-2",
    title: "Podcast Episode #45 — Growth Hacking",
    thumbnail: "",
    duration: "1:12:07",
    createdAt: "Yesterday",
    status: "processing",
    clipsCount: 0,
  },
  {
    id: "proj-3",
    title: "Product Demo — ClipForge AI",
    thumbnail: "",
    duration: "08:22",
    createdAt: "3 days ago",
    status: "ready",
    clipsCount: 5,
  },
  {
    id: "proj-4",
    title: "Interview with CEO of TechCorp",
    thumbnail: "",
    duration: "45:10",
    createdAt: "5 days ago",
    status: "ready",
    clipsCount: 12,
  },
  {
    id: "proj-5",
    title: "Tutorial: Video Editing Basics",
    thumbnail: "",
    duration: "18:44",
    createdAt: "1 week ago",
    status: "failed",
    clipsCount: 0,
  },
  {
    id: "proj-6",
    title: "Q&A Live Stream Highlights",
    thumbnail: "",
    duration: "2:05:30",
    createdAt: "2 weeks ago",
    status: "ready",
    clipsCount: 15,
  },
];

/* ── Animation Variants ── */
const gridVariants: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const itemVariants: any = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

/**
 * RecentProjects — Grid of project cards with thumbnails, status badges,
 * clip counts, and animated entrance
 */
const RecentProjects: FC<RecentProjectsProps> = ({ className = "" }) => {
  if (mockProjects.length === 0) {
    return (
      <div className={`glass rounded-2xl p-8 text-center ${className}`}>
        <FolderOpen className="w-12 h-12 text-text-muted mx-auto mb-3" />
        <h3 className="text-base font-semibold text-text-primary mb-1">
          No projects yet
        </h3>
        <p className="text-sm text-text-muted mb-4">
          Upload a video to get started with your first project.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-text-primary">
          Recent Projects
        </h2>
        <Link
          href="/projects"
          className="flex items-center gap-1 text-sm text-primary-light hover:text-primary transition-colors font-medium"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Projects Grid */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {mockProjects.map((project) => {
          const status = statusConfig[project.status];
          return (
            <motion.div key={project.id} variants={itemVariants}>
              <Link href={`/projects/${project.id}`}>
                <div className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-primary/30 transition-all duration-300">
                  {/* Thumbnail */}
                  <div className="relative h-36 bg-surface-hover overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center">
                      <Film className="w-10 h-10 text-text-muted/40" />
                    </div>
                    {/* Play overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-5 h-5 text-white fill-white" />
                      </div>
                    </div>
                    {/* Duration badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/70 text-[11px] font-mono text-white">
                      {project.duration}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-3.5 space-y-2.5">
                    <h3 className="text-sm font-medium text-text-primary line-clamp-1 group-hover:text-primary-light transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-text-muted">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {project.createdAt}
                        </span>
                        <span className="flex items-center gap-1">
                          <Film className="w-3 h-3" />
                          {project.clipsCount} clips
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default RecentProjects;
