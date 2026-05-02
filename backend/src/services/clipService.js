/**
 * Clip Service
 * 
 * Core clip selection algorithm. Analyzes transcripts, scene changes,
 * and content to identify the best segments for short-form clips.
 */
import { scoreSegment } from './hookService.js';

/**
 * Analyze transcript and scene data to find the best clip segments.
 * 
 * @param {Object} params
 * @param {string} params.transcript - Raw transcript text
 * @param {Array} params.timestampedTranscript - Word-level timestamps [{word, start, end}]
 * @param {Array} params.sceneTimestamps - Scene boundaries [seconds]
 * @param {number} params.videoDuration - Total video duration in seconds
 * @param {number} params.clipDuration - Desired clip duration in seconds
 * @param {number} params.clipCount - Number of clips to generate (1-12)
 * @returns {Array} Ranked clip segments [{startTime, endTime, duration, viralScore, transcript}]
 */
export function findBestClipSegments(params) {
  const {
    transcript = '',
    timestampedTranscript = [],
    sceneTimestamps = [],
    videoDuration = 0,
    clipDuration = 60,
    clipCount = 3,
  } = params;

  if (!videoDuration || videoDuration < clipDuration) {
    // Video too short — return single clip of entire video
    return [{
      startTime: 0,
      endTime: Math.min(videoDuration, clipDuration),
      duration: Math.min(videoDuration, clipDuration),
      viralScore: 50,
      transcript: transcript.slice(0, 500),
    }];
  }

  // Parse timestamped transcript
  let words = [];
  try {
    words = typeof timestampedTranscript === 'string'
      ? JSON.parse(timestampedTranscript)
      : timestampedTranscript;
  } catch { words = []; }

  // Parse scene timestamps
  let scenes = [];
  try {
    scenes = typeof sceneTimestamps === 'string'
      ? JSON.parse(sceneTimestamps)
      : sceneTimestamps;
  } catch { scenes = []; }

  // Generate candidate segments using sliding window
  const stepSize = Math.max(10, clipDuration / 4); // Step by 25% of clip duration
  const candidates = [];

  for (let start = 0; start + clipDuration <= videoDuration; start += stepSize) {
    const end = start + clipDuration;
    
    // Get transcript for this segment
    const segmentWords = words.filter(w => w.start >= start && w.end <= end);
    const segmentText = segmentWords.map(w => w.word || w.text).join(' ');

    // Score this segment
    const score = scoreCandidate({
      startTime: start,
      endTime: end,
      text: segmentText,
      words: segmentWords,
      scenes,
      clipDuration,
    });

    candidates.push({
      startTime: start,
      endTime: end,
      duration: clipDuration,
      viralScore: score,
      transcript: segmentText.slice(0, 500),
      wordCount: segmentWords.length,
    });
  }

  // Sort by viral score
  candidates.sort((a, b) => b.viralScore - a.viralScore);

  // Select top N non-overlapping clips
  const selected = [];
  for (const candidate of candidates) {
    if (selected.length >= clipCount) break;

    // Check overlap with already selected clips
    const overlaps = selected.some(sel => {
      const overlapStart = Math.max(sel.startTime, candidate.startTime);
      const overlapEnd = Math.min(sel.endTime, candidate.endTime);
      const overlapDuration = Math.max(0, overlapEnd - overlapStart);
      return overlapDuration > clipDuration * 0.3; // >30% overlap
    });

    if (!overlaps) {
      selected.push(candidate);
    }
  }

  // If we couldn't find enough non-overlapping clips, relax constraints
  if (selected.length < clipCount) {
    for (const candidate of candidates) {
      if (selected.length >= clipCount) break;
      if (!selected.includes(candidate)) {
        selected.push(candidate);
      }
    }
  }

  // Snap to sentence boundaries if possible
  return selected.map(clip => snapToSentenceBoundary(clip, words));
}

/**
 * Score a candidate clip segment
 */
function scoreCandidate({ startTime, endTime, text, words, scenes, clipDuration }) {
  let score = 0;

  // 1. Transcript quality score (keyword analysis)
  score += scoreSegment(text) * 0.4;

  // 2. Scene change density (moderate = good, too many = chaotic)
  const sceneChanges = scenes.filter(t => t >= startTime && t <= endTime).length;
  const idealChanges = clipDuration / 15; // ~1 change per 15 seconds
  const scenePenalty = Math.abs(sceneChanges - idealChanges);
  score += Math.max(0, 20 - scenePenalty * 3);

  // 3. Speech density (some speech = good, silence = bad, non-stop = overwhelming)
  const speechDuration = words.reduce((sum, w) => sum + (w.end - w.start), 0);
  const speechRatio = speechDuration / clipDuration;
  if (speechRatio > 0.3 && speechRatio < 0.85) {
    score += 15; // Good speech density
  } else if (speechRatio < 0.1) {
    score -= 10; // Too much silence
  }

  // 4. Opening strength (first 5 seconds should have speech)
  const openingWords = words.filter(w => w.start >= startTime && w.start < startTime + 5);
  if (openingWords.length > 3) {
    score += 10; // Strong opening
  }

  // 5. Avoid starting mid-sentence
  if (words.length > 0) {
    const firstWord = words[0];
    if (firstWord && /^[A-Z]/.test(firstWord.word || firstWord.text || '')) {
      score += 5; // Starts with capitalized word (likely sentence start)
    }
  }

  // 6. Not too close to video start/end (usually intro/outro)
  if (startTime < 30) score -= 5;
  
  return Math.max(0, Math.round(score));
}

/**
 * Adjust clip boundaries to align with sentence boundaries
 */
function snapToSentenceBoundary(clip, words) {
  if (!words || words.length === 0) return clip;

  const adjusted = { ...clip };

  // Find nearest sentence start (word after period/question mark) within 3 seconds
  const nearStart = words.filter(w => {
    const diff = Math.abs(w.start - clip.startTime);
    return diff < 3;
  });

  for (const word of nearStart) {
    const text = word.word || word.text || '';
    if (/^[A-Z]/.test(text)) {
      adjusted.startTime = word.start;
      adjusted.endTime = adjusted.startTime + clip.duration;
      break;
    }
  }

  return adjusted;
}

/**
 * Generate equally-spaced clips when no transcript/scene data available
 */
export function generateEvenClips(videoDuration, clipDuration, clipCount) {
  const clips = [];
  const usableDuration = videoDuration - 5; // Leave 5s buffer at end
  const spacing = Math.max(clipDuration, usableDuration / clipCount);

  for (let i = 0; i < clipCount; i++) {
    const start = Math.min(i * spacing, usableDuration - clipDuration);
    if (start < 0) break;

    clips.push({
      startTime: Math.max(0, start),
      endTime: Math.min(start + clipDuration, videoDuration),
      duration: clipDuration,
      viralScore: 50 - i * 3, // Decreasing score
      transcript: '',
    });
  }

  return clips;
}

export default { findBestClipSegments, generateEvenClips };
