import { open, writeFile } from 'node:fs/promises';
import { reportPath } from '@/config';

export type JobData = {
  email: { email: string };
  report: { sendTo: string };
};

export type JobName = keyof JobData;

// Declare jobs here
export const jobs = {
  email: sendReportEmail,
  report: generateReport,
} satisfies {
  [N in JobName]: (data: JobData[N]) => Promise<unknown>;
};

export async function generateReport({ sendTo }: JobData['report']) {
  console.log('Start generating report for', sendTo);
  await Bun.sleep(2000);
  const generatedAt = new Date().toISOString();

  await writeFile(reportPath, `${generatedAt}\n`, 'utf8');

  return { generatedAt };
}

export async function sendReportEmail({ email }: JobData['email']) {
  console.log('Start sending email to', email);
  await Bun.sleep(2000);
  const file = await open(reportPath, 'r+');

  try {
    const sentAt = new Date().toISOString();
    const report = await file.readFile({ encoding: 'utf8' });

    await file.writeFile(`Sent at ${sentAt}\n`, {
      encoding: 'utf8',
    });

    console.log('Email sent:', {
      email,
      report,
      sentAt,
    });

    return { sentAt };
  } finally {
    await file.close();
  }
}
