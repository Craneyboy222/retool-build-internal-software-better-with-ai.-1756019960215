import { Queue, Worker } from 'bullmq';

const queue = new Queue('jobQueue');

// Queue business logic
export const addJobToQueue = async (jobName: string, data: any) => {
  try {
    await queue.add(jobName, data);
  } catch (error) {
    console.error('QueueService: Error adding job to queue', error);
  }
};

export const processJobs = () => {
  const worker = new Worker('jobQueue', async job => {
    // Process job
    console.log(`Processing job ${job.name}`);
  });

  worker.on('failed', (job, err) => {
    console.error(`QueueService: Job ${job.id} failed`, err);
  });
};