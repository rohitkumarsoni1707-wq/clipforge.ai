"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, Sparkles } from "lucide-react";
import { UserButton } from "@clerk/nextjs";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/projects": "My Projects",
  "/clips": "My Clips",
  "/subtitles": "Subtitles",
  "/downloads": "Downloads",
  "/settings": "Settings",
  "/billing": "Billing",
  "/admin": "Admin Panel",
};

export function DashboardHeader() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || "ClipForge AI";

  return (
    <header className="h-16 glass border-b border-border flex items-center gap-4 px-4 sm:px-6 lg:px-8 sticky top-0 z-20 flex-shrink-0">
      {/* Page title */}
      <h1 className="text-lg font-semibold text-text-primary flex-shrink-0">{title}</h1>

      {/* Search — hidden on mobile */}
      <div className="hidden sm:flex flex-1 max-w-xs ml-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            id="dashboard-search"
            type="search"
            placeholder="Search projects, clips..."
            className="w-full h-9 pl-9 pr-4 rounded-xl text-sm bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        {/* AI Credits badge */}
        <div
          id="ai-credits-badge"
          className="hidden sm:flex items-center gap-1.5 glass px-3 py-1.5 rounded-xl"
          title="Remaining AI credits"
        >
          <Sparkles className="w-3.5 h-3.5 text-primary-light" />
          <span className="text-xs font-mono font-bold text-primary-light">150</span>
          <span className="text-xs text-text-muted">credits</span>
        </div>

        {/* Notification bell */}
        <button
          id="notifications-btn"
          className="relative p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {/* Notification dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary-light" />
        </button>

        {/* User avatar */}
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: "w-9 h-9",
            },
          }}
        />
      </div>
    </header>
  );
}
