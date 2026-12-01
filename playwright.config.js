// Phone-size tests in both engines that matter for Glean: Safari (iPhone) and Chrome (Android).
// They run against a local copy, which never syncs to anyone's account.
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  timeout: 45_000,
  expect: { timeout: 8_000, toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:8766/', trace: 'retain-on-failure' },
  projects: [
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
    { name: 'android', use: { ...devices['Pixel 7'] } }
  ],
  webServer: { command: 'python3 -m http.server 8766', port: 8766, reuseExistingServer: true }
});
