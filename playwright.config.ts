import { defineConfig } from "@playwright/test";

/**
 * Default unconfigured preview Playwright suite.
 * Requires a fresh production build (`npm run build`) before running.
 */
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3187",
    channel: "chrome",
    trace: "retain-on-failure",
  },
  webServer:
    process.env.PW_EXTERNAL_SERVER === "1"
      ? undefined
      : {
          command:
            "node ./node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3187",
          url: "http://127.0.0.1:3187",
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
        },
  projects: [
    {
      name: "unit",
      testMatch: "unit/**/*.spec.ts",
    },
    {
      name: "desktop",
      testMatch: "e2e/**/*.spec.ts",
      use: {
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "mobile",
      testMatch: "e2e/**/*.spec.ts",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      },
    },
    {
      name: "mobile-classic-scrollbar",
      testMatch: "e2e/technology-slider.spec.ts",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: false,
        hasTouch: false,
        launchOptions: {
          ignoreDefaultArgs: ["--hide-scrollbars"],
        },
      },
    },
    {
      name: "screenshots",
      testMatch: "screenshots/**/*.spec.ts",
    },
  ],
});
