import { open, writeFile } from 'node:fs/promises';
import { reportPath } from '@/config';

export async function generateReport() {
  console.log('Start generating report');
  await Bun.sleep(2000);
  const generatedAt = new Date().toISOString();

  await writeFile(reportPath, `${generatedAt}\n`, 'utf8');

  return { generatedAt };
}

export async function sendReportEmail() {
  console.log('Start sending email');
  await Bun.sleep(2000);
  const file = await open(reportPath, 'r+');

  try {
    const sentAt = new Date().toISOString();
    const report = await file.readFile({ encoding: 'utf8' });

    await file.writeFile(`Sent at ${sentAt}\n`, {
      encoding: 'utf8',
    });

    console.log('Email sent:', {
      report,
      sentAt,
    });

    return { sentAt };
  } finally {
    await file.close();
  }
}
