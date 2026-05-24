"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Zap, Mail, Lock, Eye, EyeOff, Globe, ArrowRight, User } from "lucide-react";
import { toast } from "sonner";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Account created! Redirecting to dashboard...");
    setTimeout(() => { window.location.href = "/dashboard"; }, 1000);
    setLoading(false);
  };

  const handleGuestLogin = () => {
    toast.success("Entering as guest...");
    setTimeout(() => { window.location.href = "/dashboard"; }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-[#0f0f1a] to-[#0a0a12] p-12 relative overflow-hidden">
        {/* Grid bg */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow-sm">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl">Clip<span className="gradient-text">Forge</span> AI</span>
        </Link>

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-4xl font-extrabold mb-6 leading-tight">
              Transform your videos into{" "}
              <span className="gradient-text">viral content</span>
            </h2>
            <p className="text-[#a1a1c0] text-base mb-10 leading-relaxed">
              Join 850,000+ creators using AI to grow their audience on TikTok, Instagram, and YouTube.
            </p>

            <div className="space-y-4">
              {[
                { icon: "⚡", text: "Generate 12 viral clips from one video" },
                { icon: "🎬", text: "8 animated caption styles included" },
                { icon: "📊", text: "AI viral score for every clip" },
                { icon: "🆓", text: "Start free, no credit card required" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-[#d1d1e0]">
                  <span className="text-base">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Decorative clip cards */}
        <div className="relative z-10 flex gap-3">
          {[94, 87, 79].map((score) => (
            <div key={score} className="glass-card rounded-xl p-3 border border-white/5 flex-1">
              <div className="aspect-video bg-gradient-to-br from-purple-900/60 to-pink-900/40 rounded-lg mb-2" />
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#a1a1c0]">Clip {score}</span>
                <span className="text-xs font-bold text-green-400">{score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Zap size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg">ClipForge AI</span>
          </Link>

          <h1 className="font-display text-3xl font-extrabold text-white mb-2">Create your account</h1>
          <p className="text-[#a1a1c0] text-sm mb-8">
            Already have one?{" "}
            <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium">
              Sign in
            </Link>
          </p>

          {/* Google Auth */}
          <button
            onClick={() => toast.success("Google auth — configure Clerk for production")}
            className="w-full glass border border-white/10 rounded-xl py-3 px-4 flex items-center justify-center gap-3 text-sm font-medium hover:bg-white/5 transition-all mb-4"
          >
            <Globe size={18} className="text-blue-400" />
            Continue with Google
          </button>

          {/* Guest */}
          <button
            onClick={handleGuestLogin}
            className="w-full glass border border-purple-500/20 rounded-xl py-3 px-4 flex items-center justify-center gap-3 text-sm font-medium hover:bg-purple-500/10 transition-all mb-6 text-purple-300"
          >
            <User size={18} />
            Continue as Guest
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-[#6b6b8a]">or with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#a1a1c0] mb-2">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                <input
                  id="signup-name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-base pl-11"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1c0] mb-2">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                <input
                  id="signup-email"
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
              <label className="block text-xs font-medium text-[#a1a1c0] mb-2">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b6b8a]" />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-base pl-11 pr-11"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b6b8a] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              id="signup-submit"
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3.5 rounded-xl text-sm mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <>
                  Create Free Account
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-[#6b6b8a] mt-5 text-center">
            By signing up you agree to our{" "}
            <Link href="#" className="text-purple-400 hover:underline">Terms</Link>{" "}
            and{" "}
            <Link href="#" className="text-purple-400 hover:underline">Privacy Policy</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
