import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import config from './config/index.js';
import { setupSocket } from './socket.js';
import { errorHandler } from './middleware/errorHandler.js';
import { rateLimiter } from './middleware/rateLimiter.js';
import projectRoutes from './routes/projects.js';
import clipRoutes from './routes/clips.js';
import uploadRoutes from './routes/upload.js';
import exportRoutes from './routes/export.js';
import { registerVideoProcessor } from './workers/videoProcessor.js';
import { PrismaClient } from '@prisma/client';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Prisma
export const prisma = new PrismaClient();

// Create Express app
const app = express();
const httpServer = createServer(app);

// Setup Socket.IO
const io = setupSocket(httpServer);
export { io };

// Middleware
app.use(cors({
  origin: [config.frontendUrl, 'http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'],
  credentials: true,
  exposedHeaders: ['Content-Disposition', 'Content-Length', 'Content-Type'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);

// Serve static files from storage
app.use('/storage', express.static(config.storage.basePath));

// API Routes
app.use('/api/projects', projectRoutes);
app.use('/api/clips', clipRoutes);
app.use('/api', uploadRoutes);
app.use('/api', exportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler (must be last)
app.use(errorHandler);

// Ensure storage directories exist
const storageDirs = [
  config.storage.basePath,
  path.join(config.storage.basePath, config.storage.uploadsDir),
  path.join(config.storage.basePath, config.storage.processedDir),
  path.join(config.storage.basePath, config.storage.thumbnailsDir),
  path.join(config.storage.basePath, config.storage.exportsDir),
];
storageDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Register background workers
registerVideoProcessor();

// Start server
httpServer.listen(config.port, () => {
  console.log(`\n🚀 ClipForge API running on http://localhost:${config.port}`);
  console.log(`📁 Storage: ${config.storage.basePath}`);
  console.log(`🌐 Frontend: ${config.frontendUrl}\n`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  httpServer.close();
  process.exit(0);
});
