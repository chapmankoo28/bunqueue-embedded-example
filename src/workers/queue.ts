import { Queue } from 'bunqueue/client';
import { queuePath } from '@/config';

export type ReportJob = {
  action: 'generate' | 'email';
};

export const queueName = 'report-tasks';

export const storageOptions = {
  embedded: true,
  dataPath: queuePath,
} as const;

export const reportQueue = new Queue<ReportJob>(queueName, storageOptions);
