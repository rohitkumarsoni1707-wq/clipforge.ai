/**
 * Job Queue Manager
 * 
 * In-memory job queue for MVP. Processes video jobs sequentially.
 * Can be replaced with BullMQ + Redis for production.
 */
import { EventEmitter } from 'events';

class JobQueue extends EventEmitter {
  constructor() {
    super();
    this.queue = [];
    this.processing = false;
    this.handlers = {};
  }

  /**
   * Register a job handler
   */
  process(jobType, handler) {
    this.handlers[jobType] = handler;
  }

  /**
   * Add a job to the queue
   */
  async add(jobType, data) {
    const job = {
      id: `job-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      type: jobType,
      data,
      status: 'queued',
      progress: 0,
      createdAt: new Date(),
    };

    this.queue.push(job);
    this.emit('job:added', job);
    
    // Start processing if not already running
    if (!this.processing) {
      this._processNext();
    }

    return job;
  }

  /**
   * Process the next job in the queue
   */
  async _processNext() {
    const job = this.queue.find(j => j.status === 'queued');
    if (!job) {
      this.processing = false;
      return;
    }

    this.processing = true;
    job.status = 'processing';
    this.emit('job:started', job);

    const handler = this.handlers[job.type];
    if (!handler) {
      job.status = 'failed';
      job.error = `No handler for job type: ${job.type}`;
      this.emit('job:failed', job);
      this._processNext();
      return;
    }

    try {
      // Create a progress updater
      const updateProgress = (progress) => {
        job.progress = progress;
        this.emit('job:progress', job);
      };

      await handler(job.data, updateProgress);
      job.status = 'completed';
      job.progress = 100;
      this.emit('job:completed', job);
    } catch (error) {
      job.status = 'failed';
      job.error = error.message;
      console.error(`Job ${job.id} failed:`, error);
      this.emit('job:failed', job);
    }

    // Process next job
    setTimeout(() => this._processNext(), 100);
  }

  /**
   * Get job status
   */
  getJob(jobId) {
    return this.queue.find(j => j.id === jobId);
  }
}

// Singleton queue instance
const queue = new JobQueue();

export default queue;
