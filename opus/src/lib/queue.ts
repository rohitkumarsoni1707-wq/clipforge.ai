/**
 * BullMQ Queue definitions
 * Central registry of all job queues used by the platform.
 * Workers consume these queues in the Express microservice (server/src/workers/).
 */
import { Queue } from 'bullmq';
import redis from './redis';

const defaultOpts = {
  connection: redis,
  defaultJobOptions: {
    removeOnComplete: { count: 100 },   // Keep last 100 completed jobs
    removeOnFail: { count: 500 },       // Keep last 500 failed jobs
    attempts: 3,                        // Retry up to 3 times
    backoff: { type: 'exponential' as const, delay: 2000 },
  },
};

/** Queue for downloading YouTube videos */
export const youtubeDownloadQueue = new Queue('youtube-download', defaultOpts);

/** Queue for generating clips from videos */
export const clipGenerationQueue = new Queue('clip-generation', defaultOpts);

/** Queue for rendering final clip videos */
export const videoRenderQueue = new Queue('video-render', defaultOpts);

/** Queue for generating subtitles/transcriptions */
export const subtitleGenerationQueue = new Queue('subtitle-generation', defaultOpts);

/** Queue for AI content analysis */
export const aiAnalysisQueue = new Queue('ai-analysis', defaultOpts);
