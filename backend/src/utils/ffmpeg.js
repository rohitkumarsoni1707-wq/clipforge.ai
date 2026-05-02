import { spawn } from 'child_process';
import path from 'path';
import config from '../config/index.js';

/**
 * Get video metadata using ffprobe
 */
export function getVideoInfo(filePath) {
  return new Promise((resolve, reject) => {
    const proc = spawn('ffprobe', [
      '-v', 'quiet',
      '-print_format', 'json',
      '-show_format',
      '-show_streams',
      filePath,
    ]);

    let stdout = '';
    proc.stdout.on('data', (data) => { stdout += data; });
    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error('ffprobe failed'));
        return;
      }
      try {
        const info = JSON.parse(stdout);
        const videoStream = info.streams?.find(s => s.codec_type === 'video');
        resolve({
          duration: parseFloat(info.format?.duration || 0),
          width: videoStream?.width || 0,
          height: videoStream?.height || 0,
          codec: videoStream?.codec_name || 'unknown',
          bitrate: parseInt(info.format?.bit_rate || 0),
          size: parseInt(info.format?.size || 0),
        });
      } catch (e) {
        reject(new Error('Failed to parse ffprobe output'));
      }
    });
    proc.on('error', () => reject(new Error('ffprobe not found. Install FFmpeg.')));
  });
}

/**
 * Extract a clip from a video file
 */
export function extractClip(inputPath, outputPath, startTime, duration, options = {}) {
  return new Promise((resolve, reject) => {
    const { aspectRatio, quality } = options;
    const qualityConfig = config.qualities[quality] || config.qualities['720p'];
    const ratioConfig = config.aspectRatios[aspectRatio] || config.aspectRatios['9:16'];

    // Build filter complex for aspect ratio + scaling
    const targetW = Math.min(qualityConfig.width, ratioConfig.width);
    const targetH = Math.min(qualityConfig.height, ratioConfig.height);

    const filterComplex = [
      `scale=${targetW}:${targetH}:force_original_aspect_ratio=decrease`,
      `pad=${targetW}:${targetH}:(ow-iw)/2:(oh-ih)/2:black`,
      'setsar=1',
    ].join(',');

    const args = [
      '-y',
      '-ss', String(startTime),
      '-i', inputPath,
      '-t', String(duration),
      '-vf', filterComplex,
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-b:v', qualityConfig.bitrate,
      '-c:a', 'aac',
      '-b:a', '128k',
      '-movflags', '+faststart',
      outputPath,
    ];

    const proc = spawn('ffmpeg', args);
    let stderr = '';
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`FFmpeg clip extraction failed: ${stderr.slice(-500)}`));
      } else {
        resolve(outputPath);
      }
    });
    proc.on('error', () => reject(new Error('FFmpeg not found. Install FFmpeg.')));
  });
}

/**
 * Extract a clip with burned-in ASS subtitles
 */
export function extractClipWithSubtitles(inputPath, outputPath, startTime, duration, assPath, options = {}) {
  return new Promise((resolve, reject) => {
    const { aspectRatio, quality } = options;
    const qualityConfig = config.qualities[quality] || config.qualities['720p'];
    const ratioConfig = config.aspectRatios[aspectRatio] || config.aspectRatios['9:16'];

    const targetW = Math.min(qualityConfig.width, ratioConfig.width);
    const targetH = Math.min(qualityConfig.height, ratioConfig.height);

    // Escape backslashes and colons in path for ASS filter
    const escapedAssPath = assPath.replace(/\\/g, '/').replace(/:/g, '\\:');

    const filterComplex = [
      `scale=${targetW}:${targetH}:force_original_aspect_ratio=decrease`,
      `pad=${targetW}:${targetH}:(ow-iw)/2:(oh-ih)/2:black`,
      'setsar=1',
      `ass='${escapedAssPath}'`,
    ].join(',');

    const args = [
      '-y',
      '-ss', String(startTime),
      '-i', inputPath,
      '-t', String(duration),
      '-vf', filterComplex,
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-b:v', qualityConfig.bitrate,
      '-c:a', 'aac',
      '-b:a', '128k',
      '-movflags', '+faststart',
      outputPath,
    ];

    const proc = spawn('ffmpeg', args);
    let stderr = '';
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`FFmpeg subtitle render failed: ${stderr.slice(-500)}`));
      } else {
        resolve(outputPath);
      }
    });
    proc.on('error', () => reject(new Error('FFmpeg not found.')));
  });
}

/**
 * Generate a thumbnail frame from video
 */
export function extractFrame(inputPath, outputPath, timestamp) {
  return new Promise((resolve, reject) => {
    const args = [
      '-y',
      '-ss', String(timestamp),
      '-i', inputPath,
      '-vframes', '1',
      '-q:v', '2',
      outputPath,
    ];
    const proc = spawn('ffmpeg', args);
    let stderr = '';
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('close', (code) => {
      if (code !== 0) reject(new Error(`Frame extraction failed: ${stderr.slice(-300)}`));
      else resolve(outputPath);
    });
    proc.on('error', () => reject(new Error('FFmpeg not found.')));
  });
}

/**
 * Generate a low-res preview clip (for fast browser preview)
 */
export function generatePreview(inputPath, outputPath, startTime, duration) {
  return new Promise((resolve, reject) => {
    const args = [
      '-y',
      '-ss', String(startTime),
      '-i', inputPath,
      '-t', String(duration),
      '-vf', 'scale=480:-2',
      '-c:v', 'libx264',
      '-preset', 'ultrafast',
      '-crf', '28',
      '-c:a', 'aac',
      '-b:a', '64k',
      '-movflags', '+faststart',
      outputPath,
    ];
    const proc = spawn('ffmpeg', args);
    proc.on('close', (code) => {
      if (code !== 0) reject(new Error('Preview generation failed'));
      else resolve(outputPath);
    });
    proc.on('error', () => reject(new Error('FFmpeg not found.')));
  });
}
