import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { validateProjectInput } from '../utils/validation.js';
import queue from '../workers/queue.js';

const router = Router();
const prisma = new PrismaClient();

// GET /api/projects - List all projects
router.get('/', asyncHandler(async (req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      sourceVideo: {
        select: {
          sourceType: true,
          sourceUrl: true,
          fileName: true,
          durationSeconds: true,
          metadata: true,
        },
      },
      clips: {
        select: {
          id: true,
          status: true,
          viralScore: true,
          duration: true,
        },
      },
    },
  });

  res.json({
    success: true,
    data: projects.map(p => ({
      ...p,
      metadata: p.metadata ? JSON.parse(p.metadata) : null,
      sourceVideo: p.sourceVideo ? {
        ...p.sourceVideo,
        metadata: p.sourceVideo.metadata ? JSON.parse(p.sourceVideo.metadata) : null,
      } : null,
      clipCount: p.clips.length,
      completedClips: p.clips.filter(c => c.status === 'completed').length,
    })),
  });
}));

// GET /api/projects/:id - Get project with full details
router.get('/:id', asyncHandler(async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: {
      sourceVideo: true,
      clips: {
        orderBy: { viralScore: 'desc' },
        include: {
          settings: true,
          captions: { orderBy: { orderIndex: 'asc' } },
          thumbnail: true,
        },
      },
    },
  });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  res.json({
    success: true,
    data: {
      ...project,
      metadata: project.metadata ? JSON.parse(project.metadata) : null,
      sourceVideo: project.sourceVideo ? {
        ...project.sourceVideo,
        metadata: project.sourceVideo.metadata ? JSON.parse(project.sourceVideo.metadata) : null,
        transcriptTimestamped: undefined, // Don't send large data
        sceneTimestamps: undefined,
      } : null,
      clips: project.clips.map(clip => ({
        ...clip,
        hookSuggestions: clip.hookSuggestions ? JSON.parse(clip.hookSuggestions) : [],
        filePath: clip.filePath ? `/storage/processed/${clip.id}.mp4` : null,
        previewPath: clip.previewPath ? `/storage/processed/${clip.id}_preview.mp4` : null,
        thumbnail: clip.thumbnail ? {
          ...clip.thumbnail,
          filePath: clip.thumbnail.filePath ? `/storage/thumbnails/${clip.id}.jpg` : null,
        } : null,
      })),
    },
  });
}));

// POST /api/projects - Create new project
router.post('/', asyncHandler(async (req, res) => {
  const { title, clipCount = 3, clipDuration = 60, sourceVideoId } = req.body;

  const errors = validateProjectInput({ title, clipCount, clipDuration });
  if (errors.length > 0) {
    throw new AppError(errors.join(', '), 400);
  }

  const project = await prisma.project.create({
    data: {
      title: title.trim(),
      clipCount: parseInt(clipCount),
      clipDuration: parseInt(clipDuration),
      status: 'pending',
    },
  });

  res.status(201).json({
    success: true,
    data: project,
  });
}));

// DELETE /api/projects/:id - Delete project
router.delete('/:id', asyncHandler(async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
  });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  await prisma.project.delete({
    where: { id: req.params.id },
  });

  res.json({ success: true, message: 'Project deleted' });
}));

// GET /api/projects/:id/status - Get processing status
router.get('/:id/status', asyncHandler(async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      status: true,
      errorMessage: true,
      clips: {
        select: {
          id: true,
          status: true,
          clipIndex: true,
        },
      },
    },
  });

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  const totalClips = project.clips.length;
  const completedClips = project.clips.filter(c => c.status === 'completed').length;
  const failedClips = project.clips.filter(c => c.status === 'failed').length;

  res.json({
    success: true,
    data: {
      ...project,
      progress: totalClips > 0 ? Math.round((completedClips / totalClips) * 100) : 0,
      totalClips,
      completedClips,
      failedClips,
    },
  });
}));

export default router;
