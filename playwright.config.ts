import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// The tests compare against the same site address the build used.
if (existsSync(".env")) process.loadEnvFile(".env");

const port = 3200;

/**
 * Runs against the production build, so `npm run build` comes first.
 * Set PW_CHANNEL=chrome to use the installed Chrome instead of Playwright's own browser.
 * Set BASE_URL to test a deployment; the tests that send a form are then left out.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 4,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: process.env.BASE_URL ?? `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL },
    },
    // Run in CI. Playwright's WebKit for Windows cannot load pages with a video.
    ...(process.env.ALL_BROWSERS
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"] } },
          { name: "webkit", use: { ...devices["Desktop Safari"] } },
        ]
      : []),
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx next start -p ${port}`,
        url: `http://localhost:${port}`,
        env: { FORM_STORE_DIR: "test-results/forms", FORM_WEBHOOK_URL: "" },
      },
});
