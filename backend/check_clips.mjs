import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
const clips = await p.generatedClip.findMany({ take: 5, select: { id: true, filePath: true, status: true } });
console.log(JSON.stringify(clips, null, 2));
await p.$disconnect();
