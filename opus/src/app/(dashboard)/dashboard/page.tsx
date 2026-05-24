import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import {
  Film, FolderOpen, Database, Sparkles, TrendingUp,
  ArrowUpRight, Plus, Clock, CheckCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UploadZone } from "@/components/dashboard/upload-zone";

export const metadata: Metadata = { title: "Dashboard" };

// Helper to format duration
function formatDuration(seconds: number) {
  if (!seconds) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// Helper to format time ago
function timeAgo(date: Date) {
  const diff = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

const statusMap: Record<string, { variant: "success" | "processing" | "primary" | "error" | "warning"; label: string }> = {
  UPLOADING: { variant: "warning", label: "Uploading" },
  UPLOADED: { variant: "success", label: "Uploaded" },
  PROCESSING: { variant: "processing", label: "Processing" },
  TRANSCRIBING: { variant: "processing", label: "Transcribing" },
  ANALYZING: { variant: "primary", label: "Analyzing" },
  ANALYZED: { variant: "primary", label: "Analyzed" },
  READY: { variant: "success", label: "Ready" },
  FAILED: { variant: "error", label: "Failed" },
};

export default async function DashboardPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    redirect("/sign-in");
  }

  // Get user from database, or create if not exists (graceful sync)
  let dbUser = await prisma.user.findUnique({
    where: { clerkId },
    include: {
      _count: {
        select: {
          videos: true,
          clips: true,
        },
      },
    },
  });

  if (!dbUser) {
    dbUser = await prisma.user.create({
      data: {
        clerkId,
        email: `${clerkId}@example.com`,
        name: "New User",
        aiCredits: 10,
        storageUsedMB: 0,
        storageLimit: 500,
      },
      include: {
        _count: {
          select: {
            videos: true,
            clips: true,
          },
        },
      },
    });
  }

  // Fetch recent videos (projects)
  const recentVideos = await prisma.video.findMany({
    where: { userId: dbUser.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: {
      _count: {
        select: {
          clips: true,
        },
      },
    },
  });

  // Map to dashboard display format
  const projects = recentVideos.map((video: any) => ({
    id: video.id,
    title: video.title,
    duration: formatDuration(video.duration),
    clips: video._count.clips,
    status: video.status,
    date: timeAgo(video.createdAt),
  }));

  // Fetch active processing queue
  const processingVideos = await prisma.video.findMany({
    where: {
      userId: dbUser.id,
      status: {
        in: ["UPLOADING", "PROCESSING", "TRANSCRIBING", "ANALYZING", "ANALYZED"],
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 3,
  });

  const processingQueue = processingVideos.map((video: any) => {
    let step = "Processing video...";
    if (video.status === "UPLOADING") step = "Uploading file...";
    else if (video.status === "TRANSCRIBING") step = "Transcribing audio...";
    else if (video.status === "ANALYZING") step = "Analyzing scenes...";
    else if (video.status === "ANALYZED") step = "Finding viral hooks...";

    return {
      title: video.title,
      progress: Math.round(video.processingProgress),
      step,
    };
  });

  // Calculate storage metrics
  const storageUsedGB = (dbUser.storageUsedMB / 1024).toFixed(1);
  const storageLimitGB = (dbUser.storageLimit / 1024).toFixed(0);
  const storageProgress = Math.min(Math.round((dbUser.storageUsedMB / dbUser.storageLimit) * 100), 100);

  const stats = [
    {
      label: "Total Videos",
      value: String(dbUser._count.videos),
      change: "Source files",
      icon: FolderOpen,
      color: "from-primary to-primary-light",
      bg: "bg-primary-muted",
    },
    {
      label: "Generated Clips",
      value: String(dbUser._count.clips),
      change: "Viral highlights",
      icon: Film,
      color: "from-accent to-accent-light",
      bg: "bg-accent-muted",
    },
    {
      label: "Storage Used",
      value: `${storageUsedGB} GB`,
      change: `of ${storageLimitGB} GB`,
      icon: Database,
      color: "from-success to-success-light",
      bg: "bg-success-muted",
      progress: storageProgress,
    },
    {
      label: "AI Credits",
      value: String(dbUser.aiCredits),
      change: "Credits remaining",
      icon: Sparkles,
      color: "from-warning to-warning-light",
      bg: "bg-warning-muted",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Welcome back! 👋</h2>
          <p className="text-text-secondary text-sm mt-1">
            Here&apos;s what&apos;s happening with your content today.
          </p>
        </div>
        <Link href="/projects/new">
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />} id="dashboard-new-project">
            New Project
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} variant="glass" padding="md" className="relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <TrendingUp className="w-4 h-4 text-success opacity-60" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
            <div className="text-xs text-text-muted">{stat.label}</div>
            <div className="text-xs text-success mt-1">{stat.change}</div>
            {stat.progress !== undefined && (
              <div className="mt-3">
                <Progress value={stat.progress} size="sm" variant="gradient" />
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Upload Zone */}
      <UploadZone />

      {/* Two column: Projects + Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-text-primary">Recent Projects</h3>
            <Link href="/projects" className="text-xs text-primary-light hover:text-primary flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {projects.length === 0 ? (
              <Card variant="glass" padding="md" className="text-center py-8">
                <FolderOpen className="w-10 h-10 text-text-muted mx-auto mb-2" />
                <p className="text-sm text-text-secondary">No projects yet. Upload a video above to begin!</p>
              </Card>
            ) : (
              projects.map((project: any) => {
                const s = statusMap[project.status] || statusMap.PROCESSING;
                return (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <Card
                      variant="interactive"
                      padding="md"
                      className="flex items-center gap-4 group"
                      id={`project-card-${project.id}`}
                    >
                      {/* Thumbnail placeholder */}
                      <div className="w-20 h-12 rounded-lg bg-surface-active flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <Film className="w-5 h-5 text-text-muted group-hover:text-primary-light transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-text-primary truncate">{project.title}</div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-text-muted flex items-center gap-1">
                            <Clock className="w-3 h-3" />{project.duration}
                          </span>
                          <span className="text-xs text-text-muted">{project.clips} clips</span>
                          <span className="text-xs text-text-muted">{project.date}</span>
                        </div>
                      </div>
                      <Badge variant={s.variant} dot size="sm">{s.label}</Badge>
                    </Card>
                  </Link>
                );
              })
            )}
          </div>
        </div>

        {/* Processing Queue */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-text-primary">Processing Queue</h3>
            <Badge variant="processing" dot size="sm">{processingQueue.length} active</Badge>
          </div>
          <div className="space-y-3">
            {processingQueue.length === 0 ? (
              <Card variant="glass" padding="md" className="text-center py-6">
                <CheckCircle className="w-8 h-8 text-success mx-auto mb-2" />
                <p className="text-sm text-text-secondary">No videos processing</p>
              </Card>
            ) : (
              processingQueue.map((item: any, i: number) => (
                <Card key={i} variant="glass" padding="md" className="space-y-3">
                  <div className="text-sm font-medium text-text-primary truncate">{item.title}</div>
                  <Progress value={item.progress} variant="gradient" size="sm" showValue animated />
                  <div className="flex items-center gap-1.5 text-xs text-text-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-light animate-pulse" />
                    {item.step}
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Quick Actions */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-muted">Quick Actions</h4>
            <Link href="/clips">
              <Button variant="secondary" size="sm" className="w-full justify-start" leftIcon={<Film className="w-4 h-4" />}>
                View All Clips
              </Button>
            </Link>
            <Link href="/billing">
              <Button variant="secondary" size="sm" className="w-full justify-start" leftIcon={<Sparkles className="w-4 h-4" />}>
                Upgrade Plan
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
