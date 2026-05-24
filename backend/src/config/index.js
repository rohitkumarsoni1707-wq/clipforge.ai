import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

const config = {
  port: parseInt(process.env.PORT || '5000'),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  redisUrl: process.env.REDIS_URL || null,

  firebaseServiceAccountKeyPath: process.env.FIREBASE_SERVICE_ACCOUNT_KEY_PATH,
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
  firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  storage: {
    basePath: path.resolve(process.env.STORAGE_PATH || path.join(__dirname, '../../storage')),
    uploadsDir: 'uploads',
    processedDir: 'processed',
    thumbnailsDir: 'thumbnails',
    exportsDir: 'exports',
  },

  processing: {
    ffmpegPath: process.env.FFMPEG_PATH || 'ffmpeg',
    whisperModel: process.env.WHISPER_MODEL || 'base',
    pythonPath: process.env.PYTHON_PATH || 'python',
    maxFileSizeMB: parseInt(process.env.MAX_FILE_SIZE_MB || '500'),
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
    max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
  },

  clipDurations: [30, 60, 90, 120, 180],
  maxClipCount: 12,
  minClipCount: 1,

  aspectRatios: {
    '9:16': { width: 1080, height: 1920 },
    '1:1': { width: 1080, height: 1080 },
    '4:5': { width: 1080, height: 1350 },
    '16:9': { width: 1920, height: 1080 },
  },

  qualities: {
    '480p': { width: 854, height: 480, bitrate: '1500k' },
    '720p': { width: 1280, height: 720, bitrate: '3000k' },
    '1080p': { width: 1920, height: 1080, bitrate: '5000k' },
    '1440p': { width: 2560, height: 1440, bitrate: '8000k' },
    '4k': { width: 3840, height: 2160, bitrate: '15000k' },
  },

  captionStyles: ['clean', 'bold', 'karaoke', 'modern', 'minimal', 'neon', 'pop', 'cinematic', 'tiktok'],
};

export default config;
