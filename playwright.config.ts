import { defineConfig, devices } from "@playwright/test";

const PORT = 3000;

/** Safe test settings for the server Playwright starts. These are Cloudflare's public Turnstile test keys. */
const TEST_ENV = {
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
  TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA",
  ALLOWED_ORIGINS: `http://localhost:${PORT}`,
  DATABASE_URL: "postgres://not-used-in-e2e@localhost:5432/none",
  IP_HASH_SECRET: "e2e-only-secret-e2e-only-secret-e2e",
  CLIENT_IP_HEADER: "x-forwarded-for",
};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  webServer: {
    command: process.env.CI ? "npm run build && npm run start" : "npm run dev",
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: TEST_ENV,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});