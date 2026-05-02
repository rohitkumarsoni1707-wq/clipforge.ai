/**
 * Thumbnail Service
 * 
 * Generates thumbnails for clips using Sharp with
 * text overlay, blur backgrounds, and template effects.
 */
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import config from '../config/index.js';
import { extractFrame } from '../utils/ffmpeg.js';

const THUMBNAIL_TEMPLATES = {
  default: {
    textColor: '#FFFFFF',
    bgGradient: ['#667eea', '#764ba2'],
    fontSize: 48,
    outline: true,
    blur: true,
  },
  energetic: {
    textColor: '#FFFF00',
    bgGradient: ['#f12711', '#f5af19'],
    fontSize: 52,
    outline: true,
    blur: false,
  },
  minimal: {
    textColor: '#FFFFFF',
    bgGradient: ['#0f0c29', '#302b63'],
    fontSize: 40,
    outline: false,
    blur: true,
  },
  bold: {
    textColor: '#FFFFFF',
    bgGradient: ['#e53935', '#e35d5b'],
    fontSize: 56,
    outline: true,
    blur: false,
  },
  clean: {
    textColor: '#1a1a2e',
    bgGradient: ['#ffffff', '#f0f0f0'],
    fontSize: 44,
    outline: false,
    blur: true,
  },
};

/**
 * Generate a thumbnail for a clip
 */
export async function generateThumbnail(options) {
  const {
    videoPath,
    outputPath,
    timestamp,
    titleText = '',
    templateId = 'default',
    width = 1080,
    height = 1920,
  } = options;

  const template = THUMBNAIL_TEMPLATES[templateId] || THUMBNAIL_TEMPLATES.default;
  const thumbDir = path.dirname(outputPath);

  if (!fs.existsSync(thumbDir)) {
    fs.mkdirSync(thumbDir, { recursive: true });
  }

  try {
    // Extract frame from video
    const framePath = outputPath.replace('.jpg', '_frame.jpg');
    await extractFrame(videoPath, framePath, timestamp);

    // Read the extracted frame
    let image = sharp(framePath);
    const metadata = await image.metadata();

    // Resize and apply effects
    image = image.resize(width, height, { fit: 'cover', position: 'center' });

    // Apply blur background if template supports it
    if (template.blur) {
      // Create blurred background version
      const blurBg = await sharp(framePath)
        .resize(width, height, { fit: 'cover' })
        .blur(20)
        .modulate({ brightness: 0.6 })
        .toBuffer();

      // Create focused center crop
      const focused = await sharp(framePath)
        .resize(Math.round(width * 0.85), Math.round(height * 0.6), { fit: 'cover' })
        .toBuffer();

      // Composite: blurred bg + focused center
      image = sharp(blurBg)
        .composite([
          {
            input: focused,
            top: Math.round(height * 0.15),
            left: Math.round(width * 0.075),
          },
        ]);
    }

    // Add dark gradient overlay for text readability
    const gradientSvg = `<svg width="${width}" height="${height}">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${template.bgGradient[0]};stop-opacity:0.6"/>
          <stop offset="50%" style="stop-color:transparent;stop-opacity:0"/>
          <stop offset="100%" style="stop-color:${template.bgGradient[1]};stop-opacity:0.8"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad)"/>
    </svg>`;

    const composites = [
      { input: Buffer.from(gradientSvg), blend: 'over' },
    ];

    // Add title text if provided
    if (titleText) {
      const maxCharsPerLine = Math.floor(width / (template.fontSize * 0.55));
      const words = titleText.split(' ');
      const lines = [];
      let currentLine = '';

      for (const word of words) {
        if ((currentLine + ' ' + word).trim().length > maxCharsPerLine) {
          lines.push(currentLine.trim());
          currentLine = word;
        } else {
          currentLine += ' ' + word;
        }
      }
      if (currentLine.trim()) lines.push(currentLine.trim());

      const lineHeight = template.fontSize * 1.3;
      const totalHeight = lines.length * lineHeight;
      const startY = height - totalHeight - 100;

      const textSvg = `<svg width="${width}" height="${height}">
        <style>
          .title {
            fill: ${template.textColor};
            font-size: ${template.fontSize}px;
            font-family: Arial Black, Impact, sans-serif;
            font-weight: 900;
            text-anchor: middle;
            ${template.outline ? `paint-order: stroke; stroke: #000000; stroke-width: 3px; stroke-linecap: round; stroke-linejoin: round;` : ''}
          }
        </style>
        ${lines.map((line, i) => 
          `<text x="${width / 2}" y="${startY + i * lineHeight}" class="title">${escapeXml(line)}</text>`
        ).join('\n')}
      </svg>`;

      composites.push({ input: Buffer.from(textSvg), blend: 'over' });
    }

    // Composite everything
    const result = await image.composite(composites).jpeg({ quality: 90 }).toBuffer();
    await sharp(result).toFile(outputPath);

    // Clean up temp frame
    if (fs.existsSync(framePath)) {
      fs.unlinkSync(framePath);
    }

    return outputPath;
  } catch (error) {
    console.error('Thumbnail generation error:', error);
    // Fallback: create a simple gradient thumbnail
    return generateFallbackThumbnail(outputPath, titleText, width, height, template);
  }
}

/**
 * Fallback thumbnail when video frame extraction fails
 */
async function generateFallbackThumbnail(outputPath, titleText, width, height, template) {
  const svg = `<svg width="${width}" height="${height}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${template.bgGradient[0]}"/>
        <stop offset="100%" style="stop-color:${template.bgGradient[1]}"/>
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="${template.textColor}" font-size="${template.fontSize}" font-family="Arial Black, sans-serif" font-weight="900">
      ${escapeXml(titleText || 'ClipForge')}
    </text>
  </svg>`;

  await sharp(Buffer.from(svg)).jpeg({ quality: 90 }).toFile(outputPath);
  return outputPath;
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export function getTemplates() {
  return Object.keys(THUMBNAIL_TEMPLATES);
}

export default { generateThumbnail, getTemplates };
