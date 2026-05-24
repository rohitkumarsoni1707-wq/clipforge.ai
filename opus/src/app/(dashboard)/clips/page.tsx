import type { Metadata } from "next";
import { Film, Download, Edit, Star, Search } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "My Clips" };

const mockClips = [
  { id: "c1", title: "The Future of AI Marketing", video: "Product Launch Webinar", duration: "0:58", score: 94, ratio: "9:16", status: "READY", date: "2h ago" },
  { id: "c2", title: "Why Most Startups Fail", video: "Marketing Podcast Ep. 47", duration: "1:02", score: 87, ratio: "9:16", status: "READY", date: "5h ago" },
  { id: "c3", title: "Shocking Industry Statistics", video: "CEO Interview", duration: "0:45", score: 81, ratio: "16:9", status: "RENDERING", date: "5h ago" },
  { id: "c4", title: "3 Mistakes That Cost Millions", video: "Product Launch Webinar", duration: "1:15", score: 76, ratio: "9:16", status: "READY", date: "1d ago" },
  { id: "c5", title: "The Secret to Viral Content", video: "Marketing Podcast Ep. 47", duration: "0:52", score: 71, ratio: "1:1", status: "READY", date: "1d ago" },
  { id: "c6", title: "How AI is Reshaping Business", video: "CEO Interview", duration: "1:05", score: 68, ratio: "9:16", status: "EXPORTED", date: "2d ago" },
];

const statusMap: Record<string, any> = {
  READY: { variant: "success", label: "Ready" },
  RENDERING: { variant: "processing", label: "Rendering" },
  EXPORTED: { variant: "accent", label: "Exported" },
  FAILED: { variant: "error", label: "Failed" },
};

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? "text-success" : score >= 60 ? "text-warning" : "text-text-muted";
  return (
    <span className={`text-xs font-bold ${color} flex items-center gap-0.5`}>
      <Star className="w-3 h-3 fill-current" />{score}
    </span>
  );
}

export default function ClipsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">My Clips</h2>
          <p className="text-text-secondary text-sm">All your AI-generated short clips</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<Download className="w-4 h-4" />} id="clips-bulk-download">Bulk Download</Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input id="clips-search" placeholder="Search clips..." leftIcon={<Search className="w-4 h-4" />} className="sm:max-w-xs" />
        <div className="flex gap-2">
          {["All", "9:16", "16:9", "1:1", "4:5"].map(f => (
            <button key={f} id={`clips-filter-${f.replace(":","-")}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium glass text-text-secondary hover:text-text-primary transition-all ${f === "All" ? "bg-primary/15 text-primary-light border border-primary/20" : ""}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {mockClips.map((clip) => {
          const s = statusMap[clip.status];
          return (
            <Card key={clip.id} variant="glass" padding="none" className="overflow-hidden group" id={`clip-card-${clip.id}`}>
              <div className="aspect-[9/16] bg-surface-active relative flex items-center justify-center">
                <Film className="w-8 h-8 text-text-muted group-hover:text-primary-light transition-colors" />
                <div className="absolute top-2 right-2"><ScoreBadge score={clip.score} /></div>
                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] font-mono rounded px-1 py-0.5">{clip.duration}</div>
                <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] rounded px-1 py-0.5">{clip.ratio}</div>
              </div>
              <div className="p-3 space-y-2">
                <p className="text-xs font-medium text-text-primary truncate" title={clip.title}>{clip.title}</p>
                <p className="text-[10px] text-text-muted truncate">{clip.video}</p>
                <div className="flex justify-between items-center">
                  <Badge variant={s.variant} size="sm">{s.label}</Badge>
                </div>
                <div className="flex gap-1.5">
                  <Link href={`/editor/${clip.id}`} className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full text-[10px] h-7 px-2" id={`clip-edit-${clip.id}`}>Edit</Button>
                  </Link>
                  <Button variant="primary" size="icon-sm" className="h-7 w-7" id={`clip-dl-${clip.id}`}><Download className="w-3 h-3" /></Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
