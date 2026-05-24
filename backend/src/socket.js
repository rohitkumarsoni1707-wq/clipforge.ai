import { Server } from 'socket.io';
import config from './config/index.js';

let ioInstance = null;

export function setupSocket(httpServer) {
  ioInstance = new Server(httpServer, {
    cors: {
      origin: [config.frontendUrl, 'http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'],
      methods: ['GET', 'POST'],
    },
    transports: ['websocket', 'polling'],
  });

  ioInstance.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Join project room for targeted updates
    socket.on('join-project', (projectId) => {
      socket.join(`project:${projectId}`);
      console.log(`📡 Socket ${socket.id} joined project:${projectId}`);
    });

    socket.on('leave-project', (projectId) => {
      socket.leave(`project:${projectId}`);
    });

    socket.on('disconnect', () => {
      console.log(`🔌 Client disconnected: ${socket.id}`);
    });
  });

  return ioInstance;
}

export function getIO() {
  return ioInstance;
}

// Emit progress to a specific project room
export function emitProgress(projectId, event, data) {
  if (ioInstance) {
    ioInstance.to(`project:${projectId}`).emit(event, { projectId, ...data });
  }
}
