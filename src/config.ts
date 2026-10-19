import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

export const storageDir = process.env.STORAGE_DIR ?? join(import.meta.dir, '..', 'storage');

mkdirSync(storageDir, { recursive: true });

export const reportPath = join(storageDir, 'report.txt');
export const queuePath = join(storageDir, 'queue.db');
