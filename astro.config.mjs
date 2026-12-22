import { defineConfig } from 'astro/config';

// GitHub Pages serves this repo under its name. With a custom domain, set SITE_BASE=/ and SITE_URL.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://taona89.github.io',
  base: process.env.SITE_BASE ?? '/SDET-SOLUTIONS-SITE',
  trailingSlash: 'ignore',
  build: { format: process.env.SITE_FORMAT ?? 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
