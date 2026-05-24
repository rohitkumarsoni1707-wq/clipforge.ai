"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  LayoutDashboard, FolderOpen, Film, Captions, Download,
  Settings, CreditCard, ChevronLeft, ChevronRight, Sparkles, Database,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/projects", icon: FolderOpen, label: "Projects" },
  { href: "/clips", icon: Film, label: "My Clips" },
  { href: "/subtitles", icon: Captions, label: "Subtitles" },
  { href: "/downloads", icon: Download, label: "Downloads" },
];

const bottomNavItems = [
  { href: "/settings", icon: Settings, label: "Settings" },
  { href: "/billing", icon: CreditCard, label: "Billing" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-screen sticky top-0 flex flex-col glass border-r border-border overflow-hidden z-30"
    >
      {/* Logo + collapse toggle */}
      <div className="h-16 flex items-center px-4 border-b border-border flex-shrink-0">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1"
          >
            <Logo size="sm" />
          </motion.div>
        )}
        <button
          id="sidebar-toggle"
          onClick={onToggle}
          className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors flex-shrink-0"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 overflow-y-auto hide-scrollbar">
        <div className="space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                id={`sidebar-nav-${label.toLowerCase().replace(/ /g, "-")}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                  active
                    ? "bg-primary/15 text-primary-light border border-primary/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                )}
                title={collapsed ? label : undefined}
              >
                <Icon className={cn("w-5 h-5 flex-shrink-0", active && "text-primary-light")} />
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-medium truncate"
                  >
                    {label}
                  </motion.span>
                )}
                {active && !collapsed && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-light" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-border space-y-1">
          {bottomNavItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                id={`sidebar-nav-${label.toLowerCase()}`}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                  active
                    ? "bg-primary/15 text-primary-light"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-hover"
                )}
                title={collapsed ? label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium">{label}</span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom: AI Credits + Storage */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-t border-border space-y-3"
        >
          {/* AI Credits */}
          <div className="glass rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                AI Credits
              </div>
              <span className="text-xs font-mono text-primary-light font-bold">150</span>
            </div>
            <Progress value={75} variant="gradient" size="sm" />
          </div>

          {/* Storage */}
          <div className="glass rounded-xl p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                <Database className="w-3.5 h-3.5 text-accent" />
                Storage
              </div>
              <span className="text-xs font-mono text-text-muted">8.2 / 20 GB</span>
            </div>
            <Progress value={41} variant="accent" size="sm" />
          </div>
        </motion.div>
      )}
    </motion.aside>
  );
}
