import { defineConfig } from '@playwright/test';

const baseURL = 'http://localhost:4321/SDET-SOLUTIONS-SITE/';
export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL, channel: process.env.BROWSER_CHANNEL },
  webServer: { command: 'npx astro preview --ignore-lock', url: baseURL, reuseExistingServer: !process.env.CI },
});
