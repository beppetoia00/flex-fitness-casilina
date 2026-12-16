import { defineConfig } from "@playwright/test";

/**
 * Collaudo automatico della checklist §11 del brief.
 * Usa Google Chrome installato sul Mac (nessun browser da scaricare).
 * Avvio: npm run test:e2e
 */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 45_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  workers: 4,
  reporter: [["list"], ["json", { outputFile: "test-results/collaudo.json" }]],
  use: {
    baseURL: "http://localhost:3200",
    channel: "chrome",
    locale: "it-IT",
    timezoneId: "Europe/Rome",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-1440", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "iphone-375",
      use: { viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
    },
    {
      name: "android-360",
      use: { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 },
    },
    {
      name: "tablet-768",
      use: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
    },
  ],
  webServer: {
    command: "node tests/e2e/servers.mjs",
    url: "http://localhost:3300",
    timeout: 600_000,
    reuseExistingServer: !process.env.CI,
    stdout: "ignore",
    stderr: "pipe",
  },
});
