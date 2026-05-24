"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { Menu, Bell, Search, Zap } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0a0a0f] overflow-hidden">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex-shrink-0 h-16 glass-card border-b border-white/5 flex items-center px-4 md:px-6 gap-4">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-[#a1a1c0]"
          >
            <Menu size={20} />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
              <input
                type="text"
                placeholder="Search projects, clips..."
                className="w-full bg-white/4 border border-white/8 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-[#6b6b8a] focus:outline-none focus:border-purple-500/50 focus:bg-white/6 transition-all"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Credits badge */}
            <div className="hidden sm:flex items-center gap-1.5 glass border border-orange-500/20 rounded-lg px-3 py-1.5">
              <Zap size={12} className="text-orange-400" />
              <span className="text-xs font-semibold text-orange-300">60 credits</span>
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-white/5 text-[#a1a1c0] hover:text-white transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold cursor-pointer">
              G
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto scrollbar-thin p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
