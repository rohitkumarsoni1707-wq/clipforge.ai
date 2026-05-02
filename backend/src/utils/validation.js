import config from '../config/index.js';

/**
 * Validates project creation input
 */
export function validateProjectInput(data) {
  const errors = [];

  if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (data.clipCount !== undefined) {
    const count = parseInt(data.clipCount);
    if (isNaN(count) || count < config.minClipCount || count > config.maxClipCount) {
      errors.push(`Clip count must be between ${config.minClipCount} and ${config.maxClipCount}`);
    }
  }

  if (data.clipDuration !== undefined) {
    const duration = parseInt(data.clipDuration);
    if (!config.clipDurations.includes(duration)) {
      errors.push(`Clip duration must be one of: ${config.clipDurations.join(', ')} seconds`);
    }
  }

  return errors;
}

/**
 * Validates YouTube URL
 */
export function validateYouTubeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const patterns = [
    /^https?:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]+/,
    /^https?:\/\/youtu\.be\/[\w-]+/,
    /^https?:\/\/(www\.)?youtube\.com\/shorts\/[\w-]+/,
  ];
  return patterns.some(p => p.test(url));
}

/**
 * Validates clip settings update
 */
export function validateClipSettings(data) {
  const errors = [];

  if (data.aspectRatio && !Object.keys(config.aspectRatios).includes(data.aspectRatio)) {
    errors.push(`Invalid aspect ratio. Must be one of: ${Object.keys(config.aspectRatios).join(', ')}`);
  }

  if (data.quality && !Object.keys(config.qualities).includes(data.quality)) {
    errors.push(`Invalid quality. Must be one of: ${Object.keys(config.qualities).join(', ')}`);
  }

  if (data.captionStyle && !config.captionStyles.includes(data.captionStyle)) {
    errors.push(`Invalid caption style. Must be one of: ${config.captionStyles.join(', ')}`);
  }

  if (data.fontSize !== undefined) {
    const size = parseInt(data.fontSize);
    if (isNaN(size) || size < 12 || size > 72) {
      errors.push('Font size must be between 12 and 72');
    }
  }

  if (data.captionPosition && !['top', 'center', 'bottom'].includes(data.captionPosition)) {
    errors.push('Caption position must be top, center, or bottom');
  }

  if (data.captionAnimation && !['none', 'fade', 'typewriter', 'highlight'].includes(data.captionAnimation)) {
    errors.push('Caption animation must be none, fade, typewriter, or highlight');
  }

  return errors;
}

/**
 * Validates video file
 */
export function validateVideoFile(file) {
  const errors = [];
  const allowedMimes = ['video/mp4', 'video/webm', 'video/avi', 'video/mov', 'video/quicktime', 'video/x-msvideo', 'video/x-matroska'];
  
  if (!file) {
    errors.push('No file uploaded');
    return errors;
  }

  if (!allowedMimes.includes(file.mimetype)) {
    errors.push('Invalid file type. Supported: MP4, WebM, AVI, MOV, MKV');
  }

  const maxBytes = config.processing.maxFileSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    errors.push(`File too large. Maximum: ${config.processing.maxFileSizeMB}MB`);
  }

  return errors;
}
