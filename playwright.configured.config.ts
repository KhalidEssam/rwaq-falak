import { defineConfig } from "@playwright/test";

/**
 * Configured production environment verification suite.
 * Builds into .next-configured with reserved documentation domains
 * (example.com) to verify /contact, canonical URLs, and indexing behavior.
 */
export default defineConfig({
  testDir: "./tests",
  testMatch: "configured/**/*.spec.ts",
  workers: 1,
  timeout: 300_000,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3188",
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer:
    process.env.PW_EXTERNAL_SERVER === "1"
      ? undefined
      : {
          command:
            "node ./node_modules/next/dist/bin/next build && node ./node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3188",
          url: "http://127.0.0.1:3188",
          reuseExistingServer: false,
          timeout: 300_000,
          env: {
            NEXT_DIST_DIR: ".next-configured",
            NEXT_PUBLIC_SITE_URL: "https://www.example.com",
            NEXT_PUBLIC_COMPANY_CONTACT_EMAIL: "enquiries@example.com",
          },
        },
});
