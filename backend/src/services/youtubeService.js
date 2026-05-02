/**
 * YouTube Service
 * 
 * Handles YouTube URL metadata fetching and video downloading via yt-dlp.
 */
import { spawn } from 'child_process';
import path from 'path';
import config from '../config/index.js';

/**
 * Fetch YouTube video metadata without downloading
 */
export function fetchYouTubeMetadata(url) {
  return new Promise((resolve, reject) => {
    const args = [
      '--dump-json',
      '--no-download',
      '--no-playlist',
      url,
    ];

    const proc = spawn('yt-dlp', args);
    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (d) => { stdout += d; });
    proc.stderr.on('data', (d) => { stderr += d; });

    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`yt-dlp metadata failed: ${stderr.slice(-300)}`));
        return;
      }
      try {
        const data = JSON.parse(stdout);
        resolve({
          title: data.title || 'Untitled',
          description: data.description || '',
          duration: data.duration || 0,
          channel: data.channel || data.uploader || '',
          thumbnail: data.thumbnail || '',
          tags: data.tags || [],
          viewCount: data.view_count || 0,
          uploadDate: data.upload_date || '',
        });
      } catch (e) {
        reject(new Error('Failed to parse yt-dlp metadata'));
      }
    });

    proc.on('error', () => {
      reject(new Error('yt-dlp not found. Install yt-dlp: pip install yt-dlp'));
    });
  });
}

/**
 * Download YouTube video
 */
export function downloadYouTubeVideo(url, outputDir, projectId) {
  return new Promise((resolve, reject) => {
    const outputTemplate = path.join(outputDir, `${projectId}.%(ext)s`);
    
    const args = [
      '-f', 'bestvideo[height<=1080]+bestaudio/best[height<=1080]',
      '--merge-output-format', 'mp4',
      '-o', outputTemplate,
      '--no-playlist',
      '--no-overwrites',
      url,
    ];

    const proc = spawn('yt-dlp', args);
    let stderr = '';
    let lastProgress = '';

    proc.stderr.on('data', (d) => { stderr += d; });
    proc.stdout.on('data', (d) => {
      const line = d.toString();
      // Extract download progress
      const match = line.match(/(\d+\.?\d*)%/);
      if (match) lastProgress = match[1];
    });

    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`yt-dlp download failed: ${stderr.slice(-300)}`));
        return;
      }
      // Find the output file
      const outputPath = path.join(outputDir, `${projectId}.mp4`);
      resolve(outputPath);
    });

    proc.on('error', () => {
      reject(new Error('yt-dlp not found. Install: pip install yt-dlp'));
    });
  });
}

export default { fetchYouTubeMetadata, downloadYouTubeVideo };
