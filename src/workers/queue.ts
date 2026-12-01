import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { Queue } from 'bunqueue/client';
import { queuePath } from '@/config';
import type { JobData, JobName } from '@/workers/jobs';

export const queueName = 'queue';

export const storageOptions = {
  embedded: true,
  dataPath: queuePath,
} as const;

if (queuePath !== ':memory:') {
  mkdirSync(dirname(queuePath), { recursive: true });
}

export const workerQueue = new Queue<JobData[JobName]>(queueName, storageOptions);

export function enqueue<N extends JobName>(name: N, data: JobData[N]) {
  return workerQueue.add(name, data);
}
