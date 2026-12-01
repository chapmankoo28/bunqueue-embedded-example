import { Worker } from 'bunqueue/client';
import { type JobData, type JobName, jobs } from '@/workers/jobs';
import { queueName, storageOptions } from '@/workers/queue';

export function startWorker() {
  const worker = new Worker<JobData[JobName]>(
    queueName,
    async (job) => {
      const run = (jobs as unknown as Record<string, (data: unknown) => Promise<unknown>>)[
        job.name
      ];

      if (!run) {
        throw new Error(`Unknown job: ${job.name}`);
      }

      return run(job.data);
    },
    {
      ...storageOptions,
      pollTimeout: 5000,
      concurrency: 1,
    },
  );

  worker.on('error', (error) => {
    console.error('Worker error:', error);
  });

  return worker;
}
