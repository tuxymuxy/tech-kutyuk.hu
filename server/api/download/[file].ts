import { createReadStream, existsSync } from 'fs';
import { resolve } from 'path';

export default defineEventHandler((event) => {
  // Decode the filename to handle special characters
  const rawFile = event.context.params.file;
  const file = decodeURIComponent(rawFile);
  const filePath = resolve(process.cwd(), 'uploads', file);
  if (!existsSync(filePath)) {
    return sendError(event, createError({ statusCode: 404, statusMessage: 'File not found' }));
  }
  return sendStream(event, createReadStream(filePath));
});