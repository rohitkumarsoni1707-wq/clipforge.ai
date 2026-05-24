/**
 * Video Processing Worker
 * 
 * Orchestrates the complete video processing pipeline:
 * 1. Download/validate source video
 * 2. Extract video metadata
 * 3. Transcribe audio
 * 4. Detect scene changes
 * 5. Find best clip segments
 * 6. Generate clips with captions, hooks, and thumbnails
 */
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';
import config from '../config/index.js';
import { getVideoInfo, extractClip, extractClipWithSubtitles, generatePreview } from '../utils/ffmpeg.js';
import { runPythonScript } from '../utils/python.js';
import { downloadYouTubeVideo, fetchYouTubeMetadata } from '../services/youtubeService.js';
import { findBestClipSegments, generateEvenClips } from '../services/clipService.js';
import { generateHooks } from '../services/hookService.js';
import { generateASS } from '../services/captionService.js';
import { generateThumbnail } from '../services/thumbnailService.js';
import { bucket, uploadToFirebase } from '../services/firebaseService.js';
import { emitProgress } from '../socket.js';
import queue from './queue.js';

const prisma = new PrismaClient();

/**
 * Register the video processing job handler
 */
export function registerVideoProcessor() {
  queue.process('process-video', async (data, updateProgress) => {
    const { projectId } = data;

    try {
      // Update project status
      await prisma.project.update({
        where: { id: projectId },
        data: { status: 'processing' },
      });
      emitProgress(projectId, 'status', { status: 'processing', step: 'Starting...', progress: 0 });

      // Step 1: Get source video file path
      const project = await prisma.project.findUnique({
        where: { id: projectId },
        include: { sourceVideo: true },
      });

      if (!project || !project.sourceVideo) {
        throw new Error('Project or source video not found');
      }

      let videoPath = project.sourceVideo.filePath;

      // Download YouTube video if needed
      if (project.sourceVideo.sourceType === 'youtube' && !videoPath) {
        emitProgress(projectId, 'status', { status: 'processing', step: 'Downloading video...', progress: 5 });
        updateProgress(5);

        const uploadsDir = path.join(config.storage.basePath, config.storage.uploadsDir);
        videoPath = await downloadYouTubeVideo(
          project.sourceVideo.sourceUrl,
          uploadsDir,
          projectId
        );

        await prisma.sourceVideo.update({
          where: { id: project.sourceVideo.id },
          data: { filePath: videoPath },
        });
      }

      if (!videoPath || !fs.existsSync(videoPath)) {
        throw new Error('Video file not found');
      }

      // Step 2: Get video info
      emitProgress(projectId, 'status', { status: 'processing', step: 'Analyzing video...', progress: 10 });
      updateProgress(10);

      let videoInfo;
      try {
        videoInfo = await getVideoInfo(videoPath);
      } catch {
        videoInfo = { duration: project.sourceVideo.durationSeconds || 120, width: 1920, height: 1080 };
      }

      await prisma.sourceVideo.update({
        where: { id: project.sourceVideo.id },
        data: {
          durationSeconds: videoInfo.duration,
          resolution: `${videoInfo.width}x${videoInfo.height}`,
        },
      });

      // Step 3: Transcribe audio
      emitProgress(projectId, 'status', { status: 'processing', step: 'Transcribing audio...', progress: 20 });
      updateProgress(20);

      let transcriptData = { text: '', segments: [], words: [] };
      try {
        const scriptPath = path.join(config.storage.basePath, '..', 'scripts', 'transcribe.py');
        if (fs.existsSync(scriptPath)) {
          transcriptData = await runPythonScript(scriptPath, [videoPath, config.processing.whisperModel]);
        }
      } catch (err) {
        console.warn('Transcription failed (Whisper not available):', err.message);
        // Continue without transcript - will use even spacing
      }

      await prisma.sourceVideo.update({
        where: { id: project.sourceVideo.id },
        data: {
          transcriptRaw: transcriptData.text || '',
          transcriptTimestamped: JSON.stringify(transcriptData.words || []),
        },
      });

      // Step 4: Detect scenes
      emitProgress(projectId, 'status', { status: 'processing', step: 'Detecting scenes...', progress: 35 });
      updateProgress(35);

      let sceneTimestamps = [];
      try {
        const sceneScript = path.join(config.storage.basePath, '..', 'scripts', 'detect_scenes.py');
        if (fs.existsSync(sceneScript)) {
          const sceneResult = await runPythonScript(sceneScript, [videoPath]);
          sceneTimestamps = sceneResult.scenes || [];
        }
      } catch (err) {
        console.warn('Scene detection failed:', err.message);
      }

      await prisma.sourceVideo.update({
        where: { id: project.sourceVideo.id },
        data: { sceneTimestamps: JSON.stringify(sceneTimestamps) },
      });

      // Step 5: Find best clip segments
      emitProgress(projectId, 'status', { status: 'processing', step: 'Finding best moments...', progress: 45 });
      updateProgress(45);

      let clipSegments;
      if (transcriptData.words && transcriptData.words.length > 0) {
        clipSegments = findBestClipSegments({
          transcript: transcriptData.text,
          timestampedTranscript: transcriptData.words,
          sceneTimestamps,
          videoDuration: videoInfo.duration,
          clipDuration: project.clipDuration,
          clipCount: project.clipCount,
        });
      } else {
        // Fallback to evenly spaced clips
        clipSegments = generateEvenClips(
          videoInfo.duration,
          project.clipDuration,
          project.clipCount
        );
      }

      // Step 6: Generate each clip
      const processedDir = path.join(config.storage.basePath, config.storage.processedDir);
      const thumbnailsDir = path.join(config.storage.basePath, config.storage.thumbnailsDir);

      for (let i = 0; i < clipSegments.length; i++) {
        const segment = clipSegments[i];
        const clipProgress = 50 + Math.round((i / clipSegments.length) * 45);
        
        emitProgress(projectId, 'status', {
          status: 'processing',
          step: `Generating clip ${i + 1} of ${clipSegments.length}...`,
          progress: clipProgress,
        });
        updateProgress(clipProgress);

        // Generate hooks for this clip
        const hooks = generateHooks(segment.transcript || transcriptData.text || project.title, 8);
        const selectedHook = hooks[0]?.text || project.title;

        // Create clip record in DB
        const clip = await prisma.generatedClip.create({
          data: {
            projectId: project.id,
            sourceVideoId: project.sourceVideo.id,
            clipIndex: i,
            startTime: segment.startTime,
            endTime: segment.endTime,
            duration: segment.duration,
            viralScore: segment.viralScore,
            hookTitle: selectedHook,
            hookSuggestions: JSON.stringify(hooks.map(h => h.text)),
            status: 'processing',
          },
        });

        // Create default clip settings
        await prisma.clipSettings.create({
          data: {
            clipId: clip.id,
            aspectRatio: '9:16',
            quality: '720p',
            captionStyle: 'modern',
          },
        });

        try {
          // Generate captions for this clip segment
          const clipCaptions = [];
          if (transcriptData.words && transcriptData.words.length > 0) {
            const segmentWords = transcriptData.words.filter(
              w => w.start >= segment.startTime && w.end <= segment.endTime
            );

            // Group words into caption lines (every ~3-5 seconds)
            let captionGroup = [];
            let groupStart = segment.startTime;
            
            for (const word of segmentWords) {
              captionGroup.push(word);
              const groupDuration = word.end - groupStart;
              
              if (groupDuration >= 3 || captionGroup.length >= 8) {
                const captionText = captionGroup.map(w => w.word || w.text).join(' ');
                const captionRecord = await prisma.caption.create({
                  data: {
                    clipId: clip.id,
                    startTime: groupStart - segment.startTime, // Relative to clip start
                    endTime: word.end - segment.startTime,
                    text: captionText,
                    words: JSON.stringify(captionGroup.map(w => w.word || w.text)),
                    wordTimestamps: JSON.stringify(captionGroup.map(w => w.start - segment.startTime)),
                    orderIndex: clipCaptions.length,
                  },
                });
                clipCaptions.push(captionRecord);
                captionGroup = [];
                groupStart = word.end;
              }
            }
            // Flush remaining words
            if (captionGroup.length > 0) {
              const captionText = captionGroup.map(w => w.word || w.text).join(' ');
              const captionRecord = await prisma.caption.create({
                data: {
                  clipId: clip.id,
                  startTime: groupStart - segment.startTime,
                  endTime: captionGroup[captionGroup.length - 1].end - segment.startTime,
                  text: captionText,
                  words: JSON.stringify(captionGroup.map(w => w.word || w.text)),
                  wordTimestamps: JSON.stringify(captionGroup.map(w => w.start - segment.startTime)),
                  orderIndex: clipCaptions.length,
                },
              });
              clipCaptions.push(captionRecord);
            }
          }

          // Generate ASS subtitle file
          const assPath = path.join(processedDir, `${clip.id}.ass`);
          if (clipCaptions.length > 0) {
            const assContent = generateASS(clipCaptions, 'modern', {});
            fs.writeFileSync(assPath, assContent, 'utf-8');
          }

          // Extract clip with subtitles
          const clipOutputPath = path.join(processedDir, `${clip.id}.mp4`);
          if (clipCaptions.length > 0 && fs.existsSync(assPath)) {
            await extractClipWithSubtitles(
              videoPath, clipOutputPath, segment.startTime, segment.duration,
              assPath, { aspectRatio: '9:16', quality: '720p' }
            );
          } else {
            await extractClip(
              videoPath, clipOutputPath, segment.startTime, segment.duration,
              { aspectRatio: '9:16', quality: '720p' }
            );
          }

          // Generate preview
          const previewPath = path.join(processedDir, `${clip.id}_preview.mp4`);
          await generatePreview(videoPath, previewPath, segment.startTime, segment.duration);

          // Generate thumbnail
          const thumbPath = path.join(thumbnailsDir, `${clip.id}.jpg`);
          const thumbMidPoint = segment.startTime + segment.duration / 3;
          await generateThumbnail({
            videoPath,
            outputPath: thumbPath,
            timestamp: thumbMidPoint,
            titleText: selectedHook,
            templateId: 'default',
          });

          // Upload to Firebase if configured
          let finalClipPath = clipOutputPath;
          let finalPreviewPath = previewPath;
          let finalThumbPath = thumbPath;

          if (bucket) {
            try {
              finalClipPath = await uploadToFirebase(clipOutputPath, `clips/${clip.id}.mp4`);
              finalPreviewPath = await uploadToFirebase(previewPath, `previews/${clip.id}.mp4`);
              finalThumbPath = await uploadToFirebase(thumbPath, `thumbnails/${clip.id}.jpg`);
              
              // Clean up local files after successful upload to save disk space
              fs.unlinkSync(clipOutputPath);
              fs.unlinkSync(previewPath);
              fs.unlinkSync(thumbPath);
              if (fs.existsSync(assPath)) fs.unlinkSync(assPath);
            } catch (uploadError) {
              console.error(`Firebase upload failed for clip ${clip.id}:`, uploadError);
              // Fallback to local paths if upload fails
            }
          }

          // Create thumbnail record
          await prisma.thumbnail.create({
            data: {
              clipId: clip.id,
              filePath: finalThumbPath,
              titleText: selectedHook,
            },
          });

          // Update clip as completed
          await prisma.generatedClip.update({
            where: { id: clip.id },
            data: {
              status: 'completed',
              filePath: finalClipPath,
              previewPath: finalPreviewPath,
            },
          });
        } catch (clipError) {
          console.error(`Failed to process clip ${i}:`, clipError);
          await prisma.generatedClip.update({
            where: { id: clip.id },
            data: {
              status: 'failed',
              errorMessage: clipError.message,
            },
          });
        }
      }

      // Step 7: Complete
      await prisma.project.update({
        where: { id: projectId },
        data: { status: 'completed' },
      });

      emitProgress(projectId, 'status', {
        status: 'completed',
        step: 'All clips generated!',
        progress: 100,
      });
      updateProgress(100);

    } catch (error) {
      console.error('Video processing failed:', error);
      
      await prisma.project.update({
        where: { id: projectId },
        data: {
          status: 'failed',
          errorMessage: error.message,
        },
      });

      emitProgress(projectId, 'status', {
        status: 'failed',
        step: 'Processing failed',
        error: error.message,
        progress: 0,
      });

      throw error;
    }
  });
}

export default { registerVideoProcessor };
