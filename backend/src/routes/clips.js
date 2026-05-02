import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { validateClipSettings } from '../utils/validation.js';
import { generateHooks } from '../services/hookService.js';

const router = Router();
const prisma = new PrismaClient();

// GET /api/clips/:id - Get clip details
router.get('/:id', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: {
      settings: true,
      captions: { orderBy: { orderIndex: 'asc' } },
      thumbnail: true,
      project: { select: { title: true, clipDuration: true } },
    },
  });

  if (!clip) throw new AppError('Clip not found', 404);

  res.json({
    success: true,
    data: {
      ...clip,
      hookSuggestions: clip.hookSuggestions ? JSON.parse(clip.hookSuggestions) : [],
      filePath: clip.filePath ? `/storage/processed/${clip.id}.mp4` : null,
      previewPath: clip.previewPath ? `/storage/processed/${clip.id}_preview.mp4` : null,
      thumbnail: clip.thumbnail ? {
        ...clip.thumbnail,
        filePath: `/storage/thumbnails/${clip.id}.jpg`,
      } : null,
    },
  });
}));

// PUT /api/clips/:id/settings - Update clip settings
router.put('/:id/settings', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: { settings: true },
  });

  if (!clip) throw new AppError('Clip not found', 404);

  const errors = validateClipSettings(req.body);
  if (errors.length > 0) throw new AppError(errors.join(', '), 400);

  const settings = await prisma.clipSettings.update({
    where: { clipId: clip.id },
    data: {
      ...req.body,
      fontSize: req.body.fontSize ? parseInt(req.body.fontSize) : undefined,
      captionBackground: req.body.captionBackground !== undefined ? Boolean(req.body.captionBackground) : undefined,
      captionShadow: req.body.captionShadow !== undefined ? Boolean(req.body.captionShadow) : undefined,
      showHook: req.body.showHook !== undefined ? Boolean(req.body.showHook) : undefined,
    },
  });

  res.json({ success: true, data: settings });
}));

// PUT /api/clips/:id/trim - Manual trim
router.put('/:id/trim', asyncHandler(async (req, res) => {
  const { startTime, endTime } = req.body;

  if (typeof startTime !== 'number' || typeof endTime !== 'number') {
    throw new AppError('startTime and endTime must be numbers', 400);
  }
  if (endTime <= startTime) {
    throw new AppError('endTime must be greater than startTime', 400);
  }
  if (endTime - startTime > 180) {
    throw new AppError('Clip duration cannot exceed 3 minutes', 400);
  }

  const clip = await prisma.generatedClip.update({
    where: { id: req.params.id },
    data: {
      startTime,
      endTime,
      duration: endTime - startTime,
    },
  });

  res.json({ success: true, data: clip });
}));

// GET /api/clips/:id/hooks - Get hook suggestions
router.get('/:id/hooks', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: {
      project: { select: { title: true } },
    },
  });

  if (!clip) throw new AppError('Clip not found', 404);

  // Get existing suggestions or generate new ones
  let hooks = [];
  if (clip.hookSuggestions) {
    hooks = JSON.parse(clip.hookSuggestions);
  } else {
    const generated = generateHooks(clip.project.title, 10);
    hooks = generated.map(h => h.text);
    
    await prisma.generatedClip.update({
      where: { id: clip.id },
      data: { hookSuggestions: JSON.stringify(hooks) },
    });
  }

  res.json({
    success: true,
    data: {
      selected: clip.hookTitle,
      suggestions: hooks,
    },
  });
}));

// PUT /api/clips/:id/hook - Select a hook
router.put('/:id/hook', asyncHandler(async (req, res) => {
  const { hookTitle } = req.body;

  if (!hookTitle || typeof hookTitle !== 'string') {
    throw new AppError('hookTitle is required', 400);
  }

  const clip = await prisma.generatedClip.update({
    where: { id: req.params.id },
    data: { hookTitle: hookTitle.trim() },
  });

  res.json({ success: true, data: { hookTitle: clip.hookTitle } });
}));

// GET /api/clips/:id/captions - Get captions
router.get('/:id/captions', asyncHandler(async (req, res) => {
  const captions = await prisma.caption.findMany({
    where: { clipId: req.params.id },
    orderBy: { orderIndex: 'asc' },
  });

  res.json({ success: true, data: captions });
}));

// PUT /api/clips/:id/captions/style - Update caption style
router.put('/:id/captions/style', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: { settings: true },
  });

  if (!clip) throw new AppError('Clip not found', 404);

  const { captionStyle, fontSize, fontColor, fontFamily, captionPosition, captionBackground, captionBgColor, captionShadow, captionAnimation } = req.body;

  const settings = await prisma.clipSettings.update({
    where: { clipId: clip.id },
    data: {
      ...(captionStyle && { captionStyle }),
      ...(fontSize && { fontSize: parseInt(fontSize) }),
      ...(fontColor && { fontColor }),
      ...(fontFamily && { fontFamily }),
      ...(captionPosition && { captionPosition }),
      ...(captionBackground !== undefined && { captionBackground: Boolean(captionBackground) }),
      ...(captionBgColor && { captionBgColor }),
      ...(captionShadow !== undefined && { captionShadow: Boolean(captionShadow) }),
      ...(captionAnimation && { captionAnimation }),
    },
  });

  res.json({ success: true, data: settings });
}));

// GET /api/clips/:id/thumbnail - Get thumbnail
router.get('/:id/thumbnail', asyncHandler(async (req, res) => {
  const thumbnail = await prisma.thumbnail.findUnique({
    where: { clipId: req.params.id },
  });

  if (!thumbnail) throw new AppError('Thumbnail not found', 404);

  res.json({
    success: true,
    data: {
      ...thumbnail,
      filePath: `/storage/thumbnails/${req.params.id}.jpg`,
    },
  });
}));

// POST /api/clips/:id/regenerate - Regenerate clip with updated settings
router.post('/:id/regenerate', asyncHandler(async (req, res) => {
  const clip = await prisma.generatedClip.findUnique({
    where: { id: req.params.id },
    include: { settings: true },
  });

  if (!clip) throw new AppError('Clip not found', 404);

  // Mark as pending and re-queue
  await prisma.generatedClip.update({
    where: { id: clip.id },
    data: { status: 'pending' },
  });

  // TODO: Queue re-rendering job
  res.json({
    success: true,
    message: 'Clip queued for regeneration',
  });
}));

export default router;
