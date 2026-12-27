import { defineConfig, devices } from "@playwright/test";

const port = process.env.E2E_PORT ?? "3100";
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  timeout: 90_000,
  expect: { timeout: 12_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
    actionTimeout: 12_000,
    navigationTimeout: 25_000,
    headless: true,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } },
    },
  ],
  webServer: {
    command: "node dist/server/index.js",
    url: `${baseURL}/api/health`,
    reuseExistingServer: false,
    timeout: 30_000,
    env: {
      ...process.env,
      NODE_ENV: "production",
      HOST: "127.0.0.1",
      PORT: port,
      DATABASE_PATH: "./data/e2e.db",
      // Test-only pacing and a short race so browser tests can finish a whole game quickly.
      // Production defaults: 25 light (15 at 3 players), 2s Weave, 10s reveal, 0.65–1.5s computer turns.
      LOREGLOW_TARGET_SCORE: "6",
      LOREGLOW_REVEAL_MS: "3500",
      LOREGLOW_WEAVE_MS: "500",
      LOREGLOW_BOT_MIN_MS: "300",
      LOREGLOW_BOT_MAX_MS: "600",
    },
  },
});
