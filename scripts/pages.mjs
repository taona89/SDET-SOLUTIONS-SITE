import fs from 'node:fs';

/** Every page of the site, read from src/pages, so a new page is tested without anyone listing it. */
export const pages = fs
  .readdirSync('src/pages', { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.astro'))
  .map((f) => f.replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
  .sort();
