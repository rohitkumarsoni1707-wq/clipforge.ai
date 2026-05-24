"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, LayoutDashboard, FolderOpen, Scissors, Settings,
  ChevronLeft, ChevronRight, Upload, BarChart3, Crown,
  HelpCircle, Bell, Shield, Users, LogOut, X
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Upload, label: "New Project", href: "/dashboard/new" },
  { icon: FolderOpen, label: "My Projects", href: "/dashboard/projects" },
  { icon: Scissors, label: "Clips", href: "/dashboard/clips" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
];

const bottomItems = [
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
  { icon: HelpCircle, label: "Help & Support", href: "/dashboard/help" },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  isAdmin?: boolean;
}

export default function Sidebar({ mobileOpen = false, onMobileClose, isAdmin = false }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const sidebarContent = (
    <div className={`flex flex-col h-full transition-all duration-300 ${collapsed ? "w-[64px]" : "w-[240px]"}`}>
      {/* Logo */}
      <div className={`flex items-center gap-2.5 px-4 h-16 border-b border-white/5 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow-sm">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-display font-bold text-base tracking-tight"
          >
            Clip<span className="gradient-text">Forge</span>
          </motion.span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map(({ icon: Icon, label, href }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={onMobileClose}
              className={`sidebar-link ${active ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className={`my-3 border-t border-white/5 ${collapsed ? "mx-1" : "mx-2"}`} />
            <Link
              href="/admin"
              onClick={onMobileClose}
              className={`sidebar-link ${pathname.startsWith("/admin") ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
            >
              <Shield size={18} className="flex-shrink-0" />
              {!collapsed && <span>Admin Panel</span>}
            </Link>
            <Link
              href="/admin/users"
              onClick={onMobileClose}
              className={`sidebar-link ${pathname === "/admin/users" ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
            >
              <Users size={18} className="flex-shrink-0" />
              {!collapsed && <span>Users</span>}
            </Link>
          </>
        )}
      </nav>

      {/* Upgrade Banner */}
      {!collapsed && (
        <div className="mx-3 mb-3">
          <div className="glass-card rounded-xl p-3 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Crown size={14} className="text-yellow-400" />
              <span className="text-xs font-semibold text-yellow-400">Free Plan</span>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-xs text-[#a1a1c0] mb-1">
                <span>Credits used</span>
                <span>40/100</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "40%" }} />
              </div>
            </div>
            <Link
              href="/dashboard/settings?tab=billing"
              className="btn btn-primary text-xs py-2 px-3 w-full rounded-lg"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>
      )}

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-white/5 space-y-1">
        {bottomItems.map(({ icon: Icon, label, href }) => (
          <Link
            key={href}
            href={href}
            onClick={onMobileClose}
            className={`sidebar-link ${pathname === href ? "active" : ""} ${collapsed ? "justify-center px-0" : ""}`}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </Link>
        ))}

        {/* User */}
        {!collapsed && (
          <div className="flex items-center gap-2.5 px-3 py-2 mt-1">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">Guest User</p>
              <p className="text-[11px] text-[#6b6b8a] truncate">Free Plan</p>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-white/5 text-[#6b6b8a] hover:text-white transition-colors">
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Collapse Toggle (desktop) */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 rounded-full glass border border-white/10 items-center justify-center text-[#a1a1c0] hover:text-white hover:bg-purple-500/20 transition-all z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block relative h-screen glass-card border-r border-white/5 sticky top-0 overflow-hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 h-full z-50 lg:hidden glass-card border-r border-white/5 overflow-hidden"
            >
              <button
                onClick={onMobileClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 text-[#a1a1c0] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
