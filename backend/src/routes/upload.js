import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { validateYouTubeUrl, validateVideoFile } from '../utils/validation.js';
import { uploadLimiter } from '../middleware/rateLimiter.js';
import { fetchYouTubeMetadata } from '../services/youtubeService.js';
import config from '../config/index.js';
import queue from '../workers/queue.js';

const router = Router();
const prisma = new PrismaClient();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(config.storage.basePath, config.storage.uploadsDir));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: config.processing.maxFileSizeMB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['video/mp4', 'video/webm', 'video/avi', 'video/mov', 'video/quicktime', 'video/x-msvideo', 'video/x-matroska'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Supported: MP4, WebM, AVI, MOV, MKV'));
    }
  },
});

// POST /api/upload - Upload video file
router.post('/upload', uploadLimiter, upload.single('video'), asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('No video file uploaded', 400);
  }

  const { title, clipCount = 3, clipDuration = 60 } = req.body;
  const projectTitle = title || req.file.originalname.replace(/\.[^.]+$/, '');

  // Create project
  const project = await prisma.project.create({
    data: {
      title: projectTitle,
      clipCount: Math.min(12, Math.max(1, parseInt(clipCount) || 3)),
      clipDuration: parseInt(clipDuration) || 60,
      status: 'pending',
    },
  });

  // Create source video record
  await prisma.sourceVideo.create({
    data: {
      projectId: project.id,
      sourceType: 'upload',
      filePath: req.file.path,
      fileName: req.file.originalname,
      metadata: JSON.stringify({
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
      }),
    },
  });

  // Queue processing
  await queue.add('process-video', { projectId: project.id });

  res.status(201).json({
    success: true,
    data: {
      projectId: project.id,
      message: 'Video uploaded successfully. Processing started.',
    },
  });
}));

// POST /api/youtube - Submit YouTube URL
router.post('/youtube', uploadLimiter, asyncHandler(async (req, res) => {
  const { url, title, clipCount = 3, clipDuration = 60 } = req.body;

  if (!validateYouTubeUrl(url)) {
    throw new AppError('Invalid YouTube URL', 400);
  }

  // Fetch metadata
  let metadata = {};
  try {
    metadata = await fetchYouTubeMetadata(url);
  } catch (err) {
    console.warn('Could not fetch YouTube metadata:', err.message);
    metadata = { title: title || 'YouTube Video' };
  }

  const projectTitle = title || metadata.title || 'YouTube Video';

  // Check duration limit (max 2 hours for MVP)
  if (metadata.duration && metadata.duration > 7200) {
    throw new AppError('Video is too long. Maximum duration: 2 hours.', 400);
  }

  // Create project
  const project = await prisma.project.create({
    data: {
      title: projectTitle,
      clipCount: Math.min(12, Math.max(1, parseInt(clipCount) || 3)),
      clipDuration: parseInt(clipDuration) || 60,
      status: 'pending',
    },
  });

  // Create source video record
  await prisma.sourceVideo.create({
    data: {
      projectId: project.id,
      sourceType: 'youtube',
      sourceUrl: url,
      durationSeconds: metadata.duration || null,
      metadata: JSON.stringify(metadata),
    },
  });

  // Queue processing
  await queue.add('process-video', { projectId: project.id });

  res.status(201).json({
    success: true,
    data: {
      projectId: project.id,
      metadata,
      message: 'YouTube video queued for processing.',
    },
  });
}));

export default router;
