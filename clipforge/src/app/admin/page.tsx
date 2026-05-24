"use client";

import { motion } from "framer-motion";
import {
  Users, Film, Zap, TrendingUp, Shield, AlertTriangle,
  Ban, CheckCircle, MoreHorizontal, Search, Filter, ChevronDown
} from "lucide-react";

const adminStats = [
  { label: "Total Users", value: "124,389", change: "+2,341 this week", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Clips Generated", value: "12.4M", change: "+89K today", icon: Film, color: "text-blue-400", bg: "bg-blue-500/10" },
  { label: "Credits Used", value: "8.9M", change: "This month", icon: Zap, color: "text-orange-400", bg: "bg-orange-500/10" },
  { label: "Revenue (MRR)", value: "$94.2K", change: "+12% vs last month", icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/10" },
];

const recentUsers = [
  { id: "u1", name: "Sarah Chen", email: "sarah@example.com", plan: "Pro", status: "active", joined: "2h ago", clips: 45 },
  { id: "u2", name: "Marcus Rodriguez", email: "marcus@example.com", plan: "Business", status: "active", joined: "5h ago", clips: 120 },
  { id: "u3", name: "Priya Sharma", email: "priya@example.com", plan: "Free", status: "suspended", joined: "1d ago", clips: 3 },
  { id: "u4", name: "Jake Thompson", email: "jake@example.com", plan: "Pro", status: "active", joined: "2d ago", clips: 67 },
  { id: "u5", name: "Amelia Watson", email: "amelia@example.com", plan: "Business", status: "active", joined: "3d ago", clips: 234 },
];

const recentJobs = [
  { id: "j1", type: "clip_generation", status: "completed", user: "sarah@example.com", duration: "2m 14s", credits: 12 },
  { id: "j2", type: "transcription", status: "running", user: "jake@example.com", duration: "45s", credits: 5 },
  { id: "j3", type: "export", status: "completed", user: "marcus@example.com", duration: "1m 02s", credits: 0 },
  { id: "j4", type: "clip_generation", status: "failed", user: "priya@example.com", duration: "30s", credits: 0 },
];

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
            <Shield size={20} className="text-red-400" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">Admin Panel</h1>
            <p className="text-[#6b6b8a] text-sm">Platform management and analytics</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {adminStats.map(({ label, value, change, icon: Icon, color, bg }) => (
            <div key={label} className="glass-card rounded-xl p-5 border border-white/5">
              <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                <Icon size={18} className={color} />
              </div>
              <div className="font-display text-2xl font-extrabold text-white mb-0.5">{value}</div>
              <div className="text-xs text-[#6b6b8a]">{label}</div>
              <div className={`text-xs mt-1 ${color}`}>{change}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Users Table */}
          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h3 className="font-semibold text-white text-sm">Recent Users</h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                  <input placeholder="Search..." className="pl-8 pr-3 py-1.5 text-xs bg-white/5 border border-white/8 rounded-lg text-white placeholder-[#6b6b8a] focus:outline-none focus:border-purple-500/50" />
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-5 py-3 text-xs font-medium text-[#6b6b8a] uppercase tracking-wide">User</th>
                    <th className="text-left px-3 py-3 text-xs font-medium text-[#6b6b8a] uppercase tracking-wide">Plan</th>
                    <th className="text-left px-3 py-3 text-xs font-medium text-[#6b6b8a] uppercase tracking-wide">Status</th>
                    <th className="text-left px-3 py-3 text-xs font-medium text-[#6b6b8a] uppercase tracking-wide">Clips</th>
                    <th className="px-3 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {user.name[0]}
                          </div>
                          <div>
                            <div className="text-xs font-medium text-white">{user.name}</div>
                            <div className="text-[10px] text-[#6b6b8a] truncate max-w-[120px]">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <span className={`badge text-[10px] ${user.plan === "Business" ? "badge-orange" : user.plan === "Pro" ? "badge-purple" : "badge-blue"}`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="px-3 py-3.5">
                        <span className={`flex items-center gap-1 text-[10px] font-medium ${user.status === "active" ? "text-green-400" : "text-red-400"}`}>
                          {user.status === "active" ? <CheckCircle size={10} /> : <AlertTriangle size={10} />}
                          {user.status}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 text-xs text-[#a1a1c0]">{user.clips}</td>
                      <td className="px-3 py-3.5">
                        <button className="p-1 hover:bg-white/10 rounded text-[#6b6b8a]">
                          <MoreHorizontal size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Jobs Monitor */}
          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h3 className="font-semibold text-white text-sm">Job Queue Monitor</h3>
              <span className="badge badge-green text-[10px]">Live</span>
            </div>
            <div className="divide-y divide-white/5">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center gap-3 px-5 py-4">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    job.status === "completed" ? "bg-green-400" : job.status === "running" ? "bg-yellow-400 animate-pulse" : "bg-red-400"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white capitalize">{job.type.replace("_", " ")}</div>
                    <div className="text-[10px] text-[#6b6b8a] truncate">{job.user}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-[10px] font-medium capitalize ${
                      job.status === "completed" ? "text-green-400" : job.status === "running" ? "text-yellow-400" : "text-red-400"
                    }`}>{job.status}</div>
                    <div className="text-[10px] text-[#6b6b8a]">{job.duration}</div>
                  </div>
                  {job.credits > 0 && (
                    <div className="text-[10px] text-orange-400 flex-shrink-0">
                      -{job.credits} cr
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
