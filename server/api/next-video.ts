import { readFileSync } from 'fs';
import { resolve } from 'path';

export default defineEventHandler(() => {
  const filePath = resolve(process.cwd(), 'next-video.json');
  const json = readFileSync(filePath, 'utf-8');
  return JSON.parse(json);
});
