import { sitePath } from "../src/lib/site-path.ts";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";

const localChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const executablePath =
  process.env.CHROME_PATH ??
  (existsSync(localChrome) ? localChrome : undefined);
const externalPreview = process.env.LUMPY_PREVIEW_URL;
const baseURL = externalPreview ?? "http://127.0.0.1:4173";

export default defineConfig({
  testDir: "../tests/e2e",
  outputDir: "../test-results/playwright",
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: { executablePath },
    trace: "retain-on-failure",
  },
  webServer: externalPreview
    ? undefined
    : {
        command: "node tests/support/serve-export.ts",
        cwd: fileURLToPath(new URL("../", import.meta.url)),
        url: baseURL + sitePath("/"),
        env: { PORT: "4173" },
        gracefulShutdown: { signal: "SIGTERM", timeout: 1000 },
      },
});
