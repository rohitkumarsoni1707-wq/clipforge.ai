"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Mail, Lock, Eye, EyeOff, Globe, ArrowRight, User } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Logged in successfully!");
    setTimeout(() => { window.location.href = "/dashboard"; }, 800);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm">
              <Zap size={20} className="text-white" />
            </div>
            <span className="font-display font-bold text-2xl">Clip<span className="gradient-text">Forge</span> AI</span>
          </Link>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-white/8">
          <h1 className="font-display text-2xl font-extrabold text-white mb-1 text-center">Welcome back</h1>
          <p className="text-[#a1a1c0] text-sm text-center mb-8">
            Don't have an account?{" "}
            <Link href="/signup" className="text-purple-400 hover:text-purple-300 font-medium">Sign up free</Link>
          </p>

          {/* Social */}
          <button
            onClick={() => toast.success("Google auth — configure Clerk for production")}
            className="w-full glass border border-white/10 rounded-xl py-3 flex items-center justify-center gap-3 text-sm font-medium hover:bg-white/5 transition-all mb-3"
          >
            <Globe size={18} className="text-blue-400" />
            Continue with Google
          </button>
          <button
            onClick={() => { toast.success("Entering as guest..."); setTimeout(() => { window.location.href = "/dashboard"; }, 800); }}
            className="w-full glass border border-purple-500/20 rounded-xl py-3 flex items-center justify-center gap-3 text-sm font-medium hover:bg-purple-500/10 transition-all mb-6 text-purple-300"
          >
            <User size={18} />
            Continue as Guest
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-[#6b6b8a]">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#a1a1c0] mb-2">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-base pl-11"
                  required
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-[#a1a1c0]">Password</label>
                <Link href="/forgot-password" className="text-xs text-purple-400 hover:text-purple-300">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-base pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b6b8a] hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3.5 rounded-xl text-sm"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <>Sign In <ArrowRight size={15} /></>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
