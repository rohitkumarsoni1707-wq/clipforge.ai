# ClipForge 🎬⚡

An open-source, AI-powered web application for automatically clipping long YouTube videos into short, viral-ready clips — like Opus Clip, but free and self-hosted.

## Features

- 🔗 **YouTube URL or File Upload** — Paste a YouTube link or drag-drop a video
- 🤖 **AI Clip Detection** — Automatically finds the most engaging moments
- 💬 **Smart Captions** — 5 caption styles (clean, bold, karaoke, modern, minimal) with word-level sync
- 🎯 **Viral Hooks** — AI-generated attention-grabbing titles for each clip
- 🖼️ **Thumbnails** — Auto-generated eye-catching thumbnails with templates
- 📐 **Multi-Format** — 9:16, 1:1, 4:5, and 16:9 aspect ratios
- 📊 **Quality Options** — 480p, 720p, 1080p export
- ⏱️ **Duration Presets** — 30s, 60s, 90s, 2min, 3min clips
- 🔢 **Clip Count** — Choose 1-12 clips to generate
- 📥 **Download** — Export individual clips or batch download all

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 + TailwindCSS 4 |
| Backend | Node.js + Express |
| Database | SQLite (via Prisma ORM) |
| Video Processing | FFmpeg |
| Transcription | faster-whisper |
| Scene Detection | PySceneDetect |
| YouTube Download | yt-dlp |
| Thumbnails | Sharp |
| Real-time | Socket.IO |
| Job Queue | In-memory (upgradeable to BullMQ + Redis) |

## Prerequisites

- **Node.js** 18+ (installed via `winget install OpenJS.NodeJS.LTS`)
- **Python** 3.9+ (for transcription and scene detection)
- **FFmpeg** (for video processing)

### Optional Python Packages
```bash
pip install faster-whisper yt-dlp scenedetect[opencv]
```

### FFmpeg Installation
```bash
# Windows (via winget)
winget install Gyan.FFmpeg

# macOS
brew install ffmpeg

# Linux
sudo apt install ffmpeg
```

## Quick Start

### 1. Clone and install
```bash
cd clipping

# Backend
cd backend
npm install
npx prisma generate
npx prisma db push

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment
```bash
# Backend .env (already created with defaults)
cp backend/.env.example backend/.env

# Frontend (already created)
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Seed demo data (optional)
```bash
cd backend
node prisma/seed.js
```

### 4. Start the app
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## Project Structure

```
clipping/
├── frontend/          # Next.js application
│   ├── src/app/       # Pages (home, dashboard, project, history)
│   └── src/lib/       # API client, constants, utilities
├── backend/           # Node.js API + Workers
│   ├── src/
│   │   ├── routes/    # API endpoints
│   │   ├── services/  # Business logic
│   │   ├── workers/   # Background processing
│   │   ├── utils/     # FFmpeg, Python, validation
│   │   └── config/    # Configuration
│   ├── prisma/        # Database schema + migrations
│   └── scripts/       # Python scripts (transcribe, detect_scenes)
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload video file |
| POST | `/api/youtube` | Submit YouTube URL |
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get project details |
| DELETE | `/api/projects/:id` | Delete project |
| GET | `/api/clips/:id` | Get clip details |
| PUT | `/api/clips/:id/settings` | Update clip settings |
| PUT | `/api/clips/:id/trim` | Manual trim |
| GET | `/api/clips/:id/hooks` | Get hook suggestions |
| PUT | `/api/clips/:id/hook` | Select a hook |
| PUT | `/api/clips/:id/captions/style` | Update caption style |
| POST | `/api/clips/:id/export` | Start export |
| GET | `/api/clips/:id/download` | Download clip |

## Database Schema

8 models: User, Project, SourceVideo, GeneratedClip, ClipSettings, Caption, Thumbnail, ExportJob

## Future Premium Features

The architecture is designed to easily add:
- 👥 Team accounts
- ☁️ Cloud rendering
- 🏷️ Watermark removal
- 📅 Scheduled publishing
- 📈 Analytics
- 💳 Payment plans

## License

MIT
