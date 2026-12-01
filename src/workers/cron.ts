import type { JobData, JobName } from '@/workers/jobs';
import { workerQueue } from '@/workers/queue';

type Cron = {
  [N in JobName]: { name: N; pattern: string; data: JobData[N] };
}[JobName];

// Declare cron jobs here
export const crons: Cron[] = [
  { name: 'report', pattern: '0 * * * *', data: { sendTo: 'abc@example.com' } },
];

export async function registerCrons() {
  for (const { name, pattern, data } of crons) {
    await workerQueue.upsertJobScheduler(name, { pattern }, { name, data });
  }
}
