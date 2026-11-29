import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:3193",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm start -- --hostname 127.0.0.1 --port 3193",
    url: "http://127.0.0.1:3193",
  },
});
