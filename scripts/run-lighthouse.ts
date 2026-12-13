import { sitePath } from "../src/lib/site-path.ts";
import { fork, spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const localChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const chromePath =
  process.env.CHROME_PATH ??
  (existsSync(localChrome) ? localChrome : chromium.executablePath());
const reportDirectory =
  process.env.LUMPY_LIGHTHOUSE_DIRECTORY ?? "test-results/lighthouse";
const lighthouseCommand = fileURLToPath(
  new URL("../node_modules/lighthouse/cli/index.js", import.meta.url),
);
const categories = [
  "performance",
  "accessibility",
  "best-practices",
  "seo",
] as const;

const preview = fork("scripts/serve-export.ts", {
  stdio: "inherit",
  env: { ...process.env, PORT: "0" },
});

try {
  const startup = { signal: AbortSignal.timeout(10_000) };
  const port = await Promise.race([
    once(preview, "message", startup).then(([message]) => message as unknown),
    once(preview, "exit", startup).then(() => null),
  ]);
  if (typeof port !== "number")
    throw new Error("The production preview did not start");
  const origin = `http://127.0.0.1:${String(port)}`;

  await mkdir(reportDirectory, { recursive: true });
  const runDirectory = await mkdtemp(join(reportDirectory, "run-"));
  console.log(`Lighthouse reports: ${runDirectory}`);
  let maximumScores = true;
  for (const [language, pathname] of [
    ["en", "/"],
    ["ru", "/ru/"],
  ] as const) {
    for (const mode of ["mobile", "desktop"]) {
      const reportPath = join(runDirectory, `${language}-${mode}.json`);
      const lighthouse = spawn(
        process.execPath,
        [
          lighthouseCommand,
          origin + sitePath(pathname),
          "--quiet",
          "--chrome-flags=--headless",
          `--only-categories=${categories.join(",")}`,
          "--output=json",
          `--output-path=${reportPath}`,
          ...(mode === "desktop" ? ["--preset=desktop"] : []),
        ],
        { stdio: "inherit", env: { ...process.env, CHROME_PATH: chromePath } },
      );
      const exitCode = await new Promise<number | null>((resolve, reject) => {
        lighthouse.once("exit", resolve);
        lighthouse.once("error", reject);
      });
      if (exitCode !== 0)
        throw new Error(`Lighthouse failed for ${language} ${mode}`);
      const report = JSON.parse(await readFile(reportPath, "utf8")) as {
        categories: Record<
          (typeof categories)[number],
          { score: number | null }
        >;
      };
      const scores = categories.map((category) =>
        Math.round((report.categories[category].score ?? 0) * 100),
      );
      console.log(
        `${language} ${mode} – ${categories.map((category, index) => `${category}=${String(scores[index])}`).join(", ")}`,
      );
      maximumScores &&= scores.every((score) => score === 100);
    }
  }

  if (!maximumScores) process.exitCode = 1;
} finally {
  preview.kill();
}
