# ClipForge AI 🎬⚡

> **AI-powered video clipping SaaS** — Turn long videos into viral short-form content in seconds.
> Inspired by OpusClip, built with Next.js 15, TypeScript, Tailwind CSS & Framer Motion.

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 AI Auto-Clipping | GPT-4o detects viral moments, hooks, and emotional peaks |
| 🎯 Viral Score System | AI scores every clip: engagement, hook, retention, trending |
| 📝 8 Caption Styles | Karaoke, Viral, TikTok, Cinematic, Gaming, Minimal, Instagram, Static |
| 🎬 Pro Timeline Editor | Multi-track editor with effects, transitions, and keyframes |
| 📐 Auto-Reframe | AI face-tracking for 9:16, 16:9, 1:1, 4:5, 21:9 |
| 📤 Multi-Format Export | MP4/MOV/WebM at up to 4K/60fps |
| 🌍 Multi-Language | 30+ languages with Whisper AI transcription |
| 💳 Subscription Tiers | Free / Pro / Business with Stripe + Razorpay |
| 🔐 Full Auth | Clerk (Google + Email + Guest mode) |
| 👤 Admin Panel | User management, job monitoring, analytics |
| 🚀 Background Jobs | BullMQ + Redis for async video processing |

---

## 🏗️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Zustand
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL (Supabase)
- **AI**: OpenAI GPT-4o + Whisper, Google Gemini, AssemblyAI
- **Video**: FFmpeg (server), Remotion, Shotstack
- **Storage**: Cloudflare R2 / AWS S3
- **Auth**: Clerk (Google + Email + Guest)
- **Payments**: Stripe + Razorpay
- **Queue**: BullMQ + Redis
- **Deploy**: Vercel (frontend) + Railway (workers)

---

## 🚀 Quick Start

```bash
# Install
npm install

# Configure env
cp .env.example .env.local

# Setup database
npx prisma generate
npx prisma db push

# Run dev server
npm run dev
```

Open http://localhost:3000

---

## 📁 Project Structure

```
src/
  app/
    page.tsx                     # Landing page
    login/page.tsx               # Login
    signup/page.tsx              # Signup
    dashboard/
      page.tsx                   # Dashboard home
      new/page.tsx               # New project (upload/YouTube)
      processing/[id]/page.tsx   # AI processing status
      clips/[projectId]/page.tsx # Generated clips + viral scores
    editor/[clipId]/page.tsx     # Full video editor
    admin/page.tsx               # Admin panel
    api/
      upload/route.ts            # File upload API
      process/route.ts           # AI clipping job API
      transcribe/route.ts        # Whisper transcription API
      viral-score/route.ts       # Viral scoring API
      projects/route.ts          # Projects CRUD API
      stripe/checkout/route.ts   # Stripe checkout API
  components/
    landing/                     # HeroSection, Features, Pricing, etc.
    layout/                      # Navbar, Sidebar, Footer
  app/globals.css                # Design system
prisma/schema.prisma             # Database schema
.env.example                     # Environment variables
```

---

## 🔑 Required API Keys

| Service | Purpose |
|---|---|
| OpenAI | Whisper + GPT-4o AI |
| Clerk | Authentication |
| Stripe | Payments |
| Supabase | Database (PostgreSQL) |
| Cloudflare R2 | Video storage |
| AssemblyAI | Transcription |
| Redis/Upstash | Job queue |

---

## 📱 Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Sign in |
| `/signup` | Create account |
| `/dashboard` | Main dashboard |
| `/dashboard/new` | New project |
| `/dashboard/processing/[id]` | Processing status |
| `/dashboard/clips/[id]` | Generated clips |
| `/editor/[clipId]` | Video editor |
| `/admin` | Admin panel |

---

## 🌐 Deployment

```bash
# Vercel (frontend)
vercel --prod

# Set env vars in Vercel dashboard
# Railway for background workers
# Supabase for database
```

---

MIT License
