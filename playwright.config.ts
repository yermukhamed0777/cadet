import { defineConfig } from '@playwright/test';

const port = Number(process.env.CADET_E2E_PORT ?? 4183);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('CADET_E2E_PORT must be a TCP port from 1 to 65535.');
}
const baseURL = `http://127.0.0.1:${port}`;

/** E2E runs against the real production build, using the locally installed Chrome. */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL,
    channel: 'chrome',
    headless: true,
    launchOptions: { args: ['--no-sandbox'] },
    locale: 'en-US',
    timezoneId: 'UTC',
    trace: 'retain-on-failure',
    screenshot: 'off',
  },
  webServer: {
    command:
      `node ./node_modules/vite/bin/vite.js build && node ./node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
