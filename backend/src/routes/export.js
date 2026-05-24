import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import config from '../config/index.js';

const router = Router();
const prisma = new PrismaClient();

// POST /api/clips/:id/export - Start export job
router.post('/clips/:id/export', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: { settings: true },
  });

  if (!clip) throw new AppError('Clip not found', 404);
  if (clip.status !== 'completed') throw new AppError('Clip is not ready for export', 400);

  const exportJob = await prisma.exportJob.create({
    data: {
      clipId: clip.id,
      status: 'completed', // For MVP, clip is already rendered
      outputPath: clip.filePath,
      format: 'mp4',
      progress: 100,
      startedAt: new Date(),
      completedAt: new Date(),
    },
  });

  // Get file size
  if (clip.filePath && fs.existsSync(clip.filePath)) {
    const stats = fs.statSync(clip.filePath);
    await prisma.exportJob.update({
      where: { id: exportJob.id },
      data: { fileSizeBytes: stats.size },
    });
  }

  res.json({
    success: true,
    data: {
      exportId: exportJob.id,
      status: 'completed',
      downloadUrl: `/api/clips/${clip.id}/download`,
    },
  });
}));

// GET /api/exports/:id/status - Check export status
router.get('/exports/:id/status', asyncHandler(async (req, res) => {
  const exportJob = await prisma.exportJob.findUnique({
    where: { id: req.params.id },
  });

  if (!exportJob) throw new AppError('Export job not found', 404);

  res.json({
    success: true,
    data: exportJob,
  });
}));

// GET /api/clips/:id/download or /api/clips/:id/download/clip.mp4
router.get(['/clips/:id/download', '/clips/:id/download/clip.mp4'], asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: { project: { select: { title: true } } },
  });

  if (!clip) throw new AppError('Clip not found', 404);
  if (!clip.filePath) throw new AppError('Clip file path not set', 404);

  // If the file path is a remote URL (Firebase), redirect to it
  if (clip.filePath.startsWith('http://') || clip.filePath.startsWith('https://')) {
    return res.redirect(clip.filePath);
  }

  // Resolve to absolute path
  const absolutePath = path.resolve(clip.filePath);

  if (!fs.existsSync(absolutePath)) {
    throw new AppError(`Clip file not found on disk: ${absolutePath}`, 404);
  }

  const stats = fs.statSync(absolutePath);
  const safeName = (clip.project?.title || 'clip')
    .replace(/[^a-zA-Z0-9\s\-_]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 60);
  const fileName = `${safeName}_clip_${clip.clipIndex + 1}.mp4`;

  res.setHeader('Content-Type', 'video/mp4');
  res.setHeader('Content-Length', stats.size);
  res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

  const stream = fs.createReadStream(absolutePath);
  stream.pipe(res);
  stream.on('error', (err) => {
    console.error('Stream error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to stream file' });
    }
  });
}));

// POST /api/projects/:id/export-all - Export all clips from project
router.post('/projects/:id/export-all', asyncHandler(async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: {
      clips: {
        where: { status: 'completed' },
      },
    },
  });

  if (!project) throw new AppError('Project not found', 404);
  if (project.clips.length === 0) throw new AppError('No completed clips to export', 400);

  const exports = [];
  for (const clip of project.clips) {
    const exportJob = await prisma.exportJob.create({
      data: {
        clipId: clip.id,
        status: 'completed',
        outputPath: clip.filePath,
        format: 'mp4',
        progress: 100,
        startedAt: new Date(),
        completedAt: new Date(),
      },
    });
    exports.push({
      clipId: clip.id,
      exportId: exportJob.id,
      downloadUrl: `/api/clips/${clip.id}/download`,
    });
  }

  res.json({
    success: true,
    data: exports,
  });
}));

export default router;
