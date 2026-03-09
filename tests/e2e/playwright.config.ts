import { defineConfig } from "@playwright/test";
import path from "node:path";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 4173);
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://127.0.0.1:${port}`;
const artifactsDir = path.resolve(process.cwd(), "artifacts");

export default defineConfig({
  testDir: path.join(process.cwd(), "tests/e2e"),
  testMatch: ["*.spec.ts"],
  fullyParallel: false,
  retries: 0,
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 10_000
  },
  outputDir: path.join(artifactsDir, "playwright-results"),
  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: path.join(artifactsDir, "playwright-report"),
        open: "never"
      }
    ]
  ],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
    actionTimeout: 10_000,
    navigationTimeout: 30_000
  },
  webServer: {
    command: `npm run dev -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
