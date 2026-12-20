import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: { channel: "chrome", baseURL: "http://localhost:3111" },
  webServer: {
    command: "pnpm start -p 3111",
    url: "http://localhost:3111",
    reuseExistingServer: true,
  },
});
