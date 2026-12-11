import { defineConfig, devices } from '@playwright/test';

try {
  process.loadEnvFile('.env.e2e');
} catch {
  // No local E2E env file. CI sets the variables directly.
}

const baseURL = process.env.E2E_BASE_URL ?? 'http://localhost:5173';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  expect: { timeout: 15_000 },
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
    // Entrances are off under reduced motion, so specs never wait on or race an animation.
    contextOptions: { reducedMotion: 'reduce' },
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: [/design-system\/motion(-library)?\.spec\.ts/],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'chromium-motion',
      testMatch: /design-system\/motion(-library)?\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        contextOptions: { reducedMotion: 'no-preference' },
      },
    },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
