FROM node:18-bullseye-slim

# Install system dependencies: FFmpeg, Python, and required libraries
RUN apt-get update && apt-get install -y \
    ffmpeg \
    python3 \
    python3-pip \
    git \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files and install Node.js dependencies
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci

# Generate Prisma client for Linux
RUN npx prisma generate

# Create storage directories
RUN mkdir -p /app/storage/uploads /app/storage/processed /app/storage/thumbnails /app/storage/exports

# Install Python dependencies globally
# We copy the requirements file or install directly
RUN pip3 install --no-cache-dir faster-whisper yt-dlp scenedetect[opencv]

# Copy application source
COPY src ./src
COPY scripts ./scripts

# Set environment variables for production
ENV NODE_ENV=production
ENV PORT=5000

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "src/server.js"]
