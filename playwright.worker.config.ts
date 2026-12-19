import { defineConfig } from "@playwright/test";

const production = process.env.TEST_PRODUCTION === "1";

// The Worker runs in Linux. Chrome may run on the Windows side of WSL.
export default defineConfig({
  testDir: "./tests/worker",
  workers: 1,
  timeout: 60_000,
  reporter: "list",
  use: {
    baseURL: production ? "https://rwaq.app" : "http://127.0.0.1:8796",
    channel: "chrome",
    navigationTimeout: 15_000,
    actionTimeout: 12_000,
    trace: "retain-on-failure",
    reducedMotion: "reduce",
  },
  projects: [
    ...(production ? [{ name: "http", grep: /@http/ }] : []),
    { name: "desktop", grepInvert: /@http/, use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", grepInvert: /@http/, use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
