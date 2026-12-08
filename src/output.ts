import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

export function outputDirectory(env = process.env): string {
  const configured = env.MAKEFUN_OUTPUT_DIR?.trim();
  return resolve(configured && configured.length > 0 ? configured : '/output');
}

export async function writeEntry(text: string, directory = outputDirectory()): Promise<string> {
  await mkdir(directory, { recursive: true });
  const target = join(directory, 'entry.txt');
  await writeFile(target, text, 'utf8');
  return target;
}
