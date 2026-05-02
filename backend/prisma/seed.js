/**
 * Database seed script
 * Creates sample demo data for testing.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Seeding database...');

  // Create a demo project (completed)
  const project1 = await prisma.project.create({
    data: {
      title: 'How to Build an AI Startup in 2024',
      status: 'completed',
      clipCount: 3,
      clipDuration: 60,
      metadata: JSON.stringify({ tags: ['AI', 'startup', 'tech'] }),
    },
  });

  const sourceVideo1 = await prisma.sourceVideo.create({
    data: {
      projectId: project1.id,
      sourceType: 'youtube',
      sourceUrl: 'https://www.youtube.com/watch?v=example1',
      durationSeconds: 1800,
      resolution: '1920x1080',
      metadata: JSON.stringify({
        title: 'How to Build an AI Startup in 2024',
        channel: 'TechCrunch',
        thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
      }),
      transcriptRaw: 'Welcome to this deep dive into building AI startups. Today we are going to cover everything from finding a problem to raising your first round of funding.',
    },
  });

  // Create demo clips
  const clips = [
    { start: 120, end: 180, score: 85, hook: 'The #1 mistake AI founders make' },
    { start: 450, end: 510, score: 72, hook: 'Why 90% of AI startups fail in year one' },
    { start: 900, end: 960, score: 65, hook: 'The secret to raising $1M for your AI idea' },
  ];

  for (let i = 0; i < clips.length; i++) {
    const clip = await prisma.generatedClip.create({
      data: {
        projectId: project1.id,
        sourceVideoId: sourceVideo1.id,
        clipIndex: i,
        startTime: clips[i].start,
        endTime: clips[i].end,
        duration: clips[i].end - clips[i].start,
        viralScore: clips[i].score,
        hookTitle: clips[i].hook,
        hookSuggestions: JSON.stringify([
          clips[i].hook,
          `You won't believe what happens when ${clips[i].hook.toLowerCase()}`,
          `The truth about AI startups will shock you`,
          `Stop making this AI startup mistake`,
          `3 things every AI founder needs to know`,
        ]),
        status: 'completed',
      },
    });

    await prisma.clipSettings.create({
      data: {
        clipId: clip.id,
        aspectRatio: '9:16',
        quality: '720p',
        captionStyle: 'modern',
      },
    });

    await prisma.caption.createMany({
      data: [
        { clipId: clip.id, startTime: 0, endTime: 3, text: 'Welcome to this deep dive', orderIndex: 0 },
        { clipId: clip.id, startTime: 3, endTime: 7, text: 'into building AI startups', orderIndex: 1 },
        { clipId: clip.id, startTime: 7, endTime: 12, text: 'Let me show you the key steps', orderIndex: 2 },
      ],
    });

    await prisma.thumbnail.create({
      data: {
        clipId: clip.id,
        titleText: clips[i].hook,
        templateId: 'default',
      },
    });
  }

  // Create a second project (processing)
  const project2 = await prisma.project.create({
    data: {
      title: 'React 19 - Everything You Need to Know',
      status: 'processing',
      clipCount: 5,
      clipDuration: 90,
    },
  });

  await prisma.sourceVideo.create({
    data: {
      projectId: project2.id,
      sourceType: 'upload',
      fileName: 'react19_talk.mp4',
      durationSeconds: 2400,
      resolution: '1920x1080',
      metadata: JSON.stringify({ originalName: 'react19_talk.mp4' }),
    },
  });

  // Create a third project (pending)
  const project3 = await prisma.project.create({
    data: {
      title: 'The Future of Web Development',
      status: 'pending',
      clipCount: 4,
      clipDuration: 60,
    },
  });

  await prisma.sourceVideo.create({
    data: {
      projectId: project3.id,
      sourceType: 'youtube',
      sourceUrl: 'https://www.youtube.com/watch?v=example3',
      metadata: JSON.stringify({
        title: 'The Future of Web Development',
        channel: 'Fireship',
      }),
    },
  });

  console.log('✅ Seed complete!');
  console.log(`   Created ${3} projects with demo data`);
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
