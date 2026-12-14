import { defineConfig } from '@playwright/test';
const base = (process.env.SHOP_BASE_URL || 'https://andrejtr4.github.io/Test_Website/').replace(/\/?$/, '/');
export default defineConfig({
  testDir: './tests', timeout: 15000, expect: { timeout: 3000 }, retries: 0, workers: 2,
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'results.json' }]],
  use: { browserName: 'chromium', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'reference', use: { baseURL: base + 'reference/' } },
    { name: 'challenge', use: { baseURL: base + 'challenge/' } },
  ],
});
