import { defineConfig } from "@playwright/test";

// The Worker runs in Linux. Chrome may run on the Windows side of WSL.
export default defineConfig({
  testDir: "./tests/worker",
  workers: 1,
  timeout: 60_000,
  reporter: "list",
  use: {
    baseURL: process.env.TEST_PRODUCTION === "1" ? "https://rwaq.app" : "http://127.0.0.1:8796",
    channel: "chrome",
    navigationTimeout: 15_000,
    actionTimeout: 12_000,
    // Keep hosted browser traffic on HTTPS over TCP, as in the HTTP checks.
    launchOptions: process.env.GITHUB_ACTIONS && process.env.TEST_PRODUCTION === "1"
      ? { args: ["--disable-quic"] }
      : {},
    trace: "retain-on-failure",
    reducedMotion: "reduce",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
