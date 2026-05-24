"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </aside>

      {/* Main content area */}
      <div
        className="flex-1 flex flex-col min-w-0 transition-all duration-300"
      >
        <DashboardHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto pb-24 lg:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <MobileNav />
    </div>
  );
}

function MobileNav() {
  const navItems = [
    { href: "/dashboard", icon: "🏠", label: "Home" },
    { href: "/projects", icon: "📁", label: "Projects" },
    { href: "/clips", icon: "🎬", label: "Clips" },
    { href: "/subtitles", icon: "💬", label: "Captions" },
    { href: "/settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-border">
      <div className="flex items-center justify-around py-2 px-4">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 py-1 px-2 rounded-lg hover:bg-surface-hover transition-colors min-w-[52px]"
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-[10px] text-text-muted">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
