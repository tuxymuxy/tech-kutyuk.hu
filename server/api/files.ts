import { readdirSync } from 'fs';
import { resolve } from 'path';

export default defineEventHandler(() => {
  const dir = resolve(process.cwd(), 'uploads');
  try {
    const files = readdirSync(dir);
    return files;
  } catch (e) {
    return [];
  }
});
