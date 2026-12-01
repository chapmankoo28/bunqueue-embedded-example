import { shutdownManager } from 'bunqueue/client';
import { Hono } from 'hono';
import { registerCrons } from '@/workers/cron';
import { enqueue } from '@/workers/queue';
import { startWorker } from '@/workers/workers';

const port = Number(process.env.PORT ?? 3000);

const app = new Hono();

app.post('/report', async (c) => {
  const job = await enqueue('report', { sendTo: 'abc@example.com' });
  return c.json({ jobId: job.id, status: 'queued' }, 202);
});

app.post('/email', async (c) => {
  const job = await enqueue('email', { email: 'abc@example.com' });
  return c.json({ jobId: job.id, status: 'queued' }, 202);
});

app.get('/health', (c) => c.json({ status: 'ok' }));

app.notFound((c) => c.text('Not Found.', 404));

const worker = startWorker();
await registerCrons();

const server = Bun.serve({
  port,
  idleTimeout: 60,
  fetch: app.fetch,
});

let shuttingDown = false;

async function shutdown() {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  try {
    await server.stop();
    await worker.close();
    shutdownManager();
    process.exit(0);
  } catch (error) {
    console.error('Shutdown failed:', error);
    process.exit(1);
  }
}

process.on('SIGTERM', () => {
  void shutdown();
});

process.on('SIGINT', () => {
  void shutdown();
});
