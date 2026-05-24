import type { Metadata } from "next";
import Link from "next/link";
import { Plus, Search, Filter, Film, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "My Projects" };

const mockProjects = [
  { id: "1", title: "Product Launch Webinar 2024", duration: "1:23:45", clips: 8, status: "READY", date: "2h ago", size: "2.1 GB" },
  { id: "2", title: "Marketing Podcast Ep. 47", duration: "0:58:12", clips: 6, status: "PROCESSING", date: "5h ago", size: "800 MB" },
  { id: "3", title: "CEO Interview — TechCrunch", duration: "0:34:28", clips: 4, status: "READY", date: "1d ago", size: "450 MB" },
  { id: "4", title: "Gaming Stream Highlights", duration: "4:12:00", clips: 12, status: "ANALYZING", date: "2d ago", size: "5.8 GB" },
  { id: "5", title: "Tutorial: Next.js 15 Deep Dive", duration: "2:15:33", clips: 9, status: "FAILED", date: "3d ago", size: "1.9 GB" },
  { id: "6", title: "Startup Pitch Competition", duration: "0:45:22", clips: 5, status: "READY", date: "5d ago", size: "620 MB" },
];

const statusMap: Record<string, any> = {
  READY: { variant: "success", label: "Ready" },
  PROCESSING: { variant: "processing", label: "Processing" },
  ANALYZING: { variant: "primary", label: "Analyzing" },
  FAILED: { variant: "error", label: "Failed" },
};

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">My Projects</h2>
          <p className="text-text-secondary text-sm">Manage your uploaded videos and generated clips</p>
        </div>
        <Link href="/projects/new">
          <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />} id="projects-new-btn">
            New Project
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          id="projects-search"
          placeholder="Search projects..."
          leftIcon={<Search className="w-4 h-4" />}
          className="sm:max-w-xs"
        />
        <div className="flex gap-2">
          {["All", "Ready", "Processing", "Failed"].map((f) => (
            <button
              key={f}
              id={`filter-${f.toLowerCase()}`}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                f === "All"
                  ? "bg-primary/15 text-primary-light border border-primary/20"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-hover glass"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {mockProjects.map((project) => {
          const s = statusMap[project.status];
          return (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card variant="interactive" padding="none" className="overflow-hidden group" id={`project-${project.id}`}>
                {/* Thumbnail */}
                <div className="aspect-video bg-surface-active flex items-center justify-center relative">
                  <Film className="w-10 h-10 text-text-muted group-hover:text-primary-light transition-colors" />
                  <div className="absolute bottom-2 right-2">
                    <Badge variant={s.variant} dot size="sm">{s.label}</Badge>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/60 rounded px-1.5 py-0.5 text-xs text-white font-mono">
                    {project.duration}
                  </div>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-text-primary truncate mb-2">{project.title}</h3>
                  <div className="flex items-center justify-between text-xs text-text-muted">
                    <span className="flex items-center gap-1"><Film className="w-3 h-3" />{project.clips} clips</span>
                    <span>{project.size}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{project.date}</span>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
