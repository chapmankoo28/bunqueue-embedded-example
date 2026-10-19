import { Worker } from 'bunqueue/client';
import { generateReport, sendReportEmail } from '@/workers/jobs';
import { queueName, type ReportJob, storageOptions } from '@/workers/queue';

export function startWorker() {
  const worker = new Worker<ReportJob>(
    queueName,
    async (job) => {
      switch (job.data.action) {
        case 'generate':
          return generateReport();

        case 'email':
          return sendReportEmail();

        default:
          throw new Error('Unsupported report action');
      }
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
