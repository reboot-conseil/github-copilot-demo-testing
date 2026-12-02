import { defineConfig, devices } from '@playwright/test';
import { lirePort } from './port';

const baseURL = `http://localhost:${lirePort()}`; // port réglé dans .env

export default defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Playwright démarre l'API de démo tout seul (ou réutilise celle qui tourne déjà).
  webServer: {
    command: 'node api-demo/server.js',
    url: baseURL,
    reuseExistingServer: true,
  },
});
