/** App-wide constants for ClipForge AI */

/* ── Subscription Plans ── */
export const PLANS = {
  FREE: {
    id: "free",
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    limits: {
      videosPerMonth: 3,
      clipsPerVideo: 5,
      maxFileSizeMB: 500,
      storageGB: 2,
      maxQuality: "720p",
      aiCredits: 10,
    },
    features: [
      "3 videos per month",
      "5 clips per video",
      "720p export quality",
      "Basic captions",
      "2 GB storage",
    ],
  },
  STARTER: {
    id: "starter",
    name: "Starter",
    monthlyPrice: 19,
    yearlyPrice: 190,
    limits: {
      videosPerMonth: 20,
      clipsPerVideo: 50,
      maxFileSizeMB: 2048,
      storageGB: 20,
      maxQuality: "1080p",
      aiCredits: 100,
    },
    features: [
      "20 videos per month",
      "50 clips per video",
      "1080p export quality",
      "All caption styles",
      "20 GB storage",
      "AI hooks & titles",
    ],
  },
  PRO: {
    id: "pro",
    name: "Pro",
    monthlyPrice: 49,
    yearlyPrice: 490,
    popular: true,
    limits: {
      videosPerMonth: -1, // unlimited
      clipsPerVideo: 200,
      maxFileSizeMB: 10240,
      storageGB: 100,
      maxQuality: "4k",
      aiCredits: 500,
    },
    features: [
      "Unlimited videos",
      "200 clips per video",
      "4K export quality",
      "Priority processing",
      "100 GB storage",
      "AI hooks & titles",
      "Face tracking",
      "Smart reframing",
    ],
  },
  BUSINESS: {
    id: "business",
    name: "Business",
    monthlyPrice: 99,
    yearlyPrice: 990,
    limits: {
      videosPerMonth: -1,
      clipsPerVideo: -1,
      maxFileSizeMB: 51200,
      storageGB: 1000,
      maxQuality: "4k",
      aiCredits: 2000,
    },
    features: [
      "Unlimited everything",
      "Team workspaces",
      "API access",
      "White-label exports",
      "1 TB storage",
      "Dedicated support",
      "Custom branding",
      "Analytics dashboard",
    ],
  },
} as const;

/* ── Supported Video Formats ── */
export const SUPPORTED_VIDEO_FORMATS = ["mp4", "mov", "webm", "avi", "mkv"] as const;
export const SUPPORTED_MIME_TYPES = [
  "video/mp4", "video/quicktime", "video/webm", "video/x-msvideo", "video/x-matroska",
] as const;

/* ── Export Quality Options ── */
export const EXPORT_QUALITIES = [
  { value: "480p", label: "480p (SD)", width: 854, height: 480 },
  { value: "720p", label: "720p (HD)", width: 1280, height: 720 },
  { value: "1080p", label: "1080p (Full HD)", width: 1920, height: 1080 },
  { value: "2k", label: "2K (QHD)", width: 2560, height: 1440 },
  { value: "4k", label: "4K (UHD)", width: 3840, height: 2160 },
] as const;

/* ── Export Format Options ── */
export const EXPORT_FORMATS = [
  { value: "mp4", label: "MP4 (H.264)", mimeType: "video/mp4" },
  { value: "mov", label: "MOV (QuickTime)", mimeType: "video/quicktime" },
  { value: "webm", label: "WEBM (VP9)", mimeType: "video/webm" },
] as const;

/* ── Aspect Ratio Options ── */
export const ASPECT_RATIOS = [
  { value: "9:16", label: "9:16 — Vertical", description: "TikTok, Shorts, Reels", icon: "📱" },
  { value: "16:9", label: "16:9 — Landscape", description: "YouTube, TV", icon: "🖥️" },
  { value: "1:1", label: "1:1 — Square", description: "Instagram, Twitter", icon: "⬜" },
  { value: "4:5", label: "4:5 — Portrait", description: "Instagram Feed", icon: "📷" },
] as const;

/* ── Clip Duration Options ── */
export const DURATION_OPTIONS = [
  { value: 15, label: "15s", description: "Ultra-short" },
  { value: 30, label: "30s", description: "Short" },
  { value: 60, label: "60s", description: "Standard" },
  { value: 90, label: "90s", description: "Extended" },
  { value: 120, label: "120s", description: "Long" },
  { value: 0, label: "Custom", description: "Set your own" },
] as const;

/* ── Subtitle Style Effects ── */
export const SUBTITLE_EFFECTS = [
  { value: "none", label: "None" },
  { value: "fade", label: "Fade In" },
  { value: "slide-up", label: "Slide Up" },
  { value: "slide-down", label: "Slide Down" },
  { value: "bounce", label: "Bounce" },
  { value: "pop", label: "Pop" },
  { value: "karaoke", label: "Karaoke" },
  { value: "word-by-word", label: "Word by Word" },
  { value: "highlight", label: "Highlight" },
  { value: "glow", label: "Glow" },
] as const;

/* ── Font Options ── */
export const FONT_OPTIONS = [
  { value: "Inter", label: "Inter" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Poppins", label: "Poppins" },
  { value: "Roboto", label: "Roboto" },
  { value: "Oswald", label: "Oswald" },
  { value: "Bebas Neue", label: "Bebas Neue" },
  { value: "Bangers", label: "Bangers" },
] as const;

/* ── Supported Languages ── */
export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "id", name: "Indonesian", flag: "🇮🇩" },
] as const;

/* ── Transcription Providers ── */
export const TRANSCRIPTION_PROVIDERS = [
  { value: "whisper", label: "OpenAI Whisper", description: "Best for multilingual content" },
  { value: "assemblyai", label: "AssemblyAI", description: "Best accuracy + speaker detection" },
  { value: "deepgram", label: "Deepgram", description: "Fastest processing" },
] as const;

/* ── Social Platforms ── */
export const SOCIAL_PLATFORMS = [
  { value: "tiktok", label: "TikTok", aspectRatio: "9:16", maxDuration: 60 },
  { value: "youtube-shorts", label: "YouTube Shorts", aspectRatio: "9:16", maxDuration: 60 },
  { value: "instagram-reels", label: "Instagram Reels", aspectRatio: "9:16", maxDuration: 90 },
  { value: "facebook-reels", label: "Facebook Reels", aspectRatio: "9:16", maxDuration: 60 },
  { value: "instagram-feed", label: "Instagram Feed", aspectRatio: "4:5", maxDuration: 60 },
  { value: "twitter", label: "Twitter/X", aspectRatio: "16:9", maxDuration: 140 },
] as const;

/* ── Job Queue Names ── */
export const QUEUE_NAMES = {
  VIDEO_PROCESSING: "video-processing",
  CLIP_GENERATION: "clip-generation",
  SUBTITLE_GENERATION: "subtitle-generation",
  VIDEO_RENDERING: "video-rendering",
  VIDEO_EXPORT: "video-export",
} as const;

/* ── API Rate Limits ── */
export const RATE_LIMITS = {
  upload: { max: 10, window: "1h" },
  generate: { max: 50, window: "1h" },
  export: { max: 100, window: "1h" },
  ai: { max: 200, window: "1h" },
} as const;

/* ── App URLs ── */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
export const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";
