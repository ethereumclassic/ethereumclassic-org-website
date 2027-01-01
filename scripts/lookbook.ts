// pnpm lookbook [--base <url>] shoots each lookbook page in both themes from a running dev server
// (default http://localhost:4321). Results show at /__dev/lookbook/.

import { execFileSync } from "node:child_process";
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import {
  LOOKBOOK_DIR,
  type LookbookRun,
  lookbookFile,
  lookbookPages,
  lookbookSizes,
  lookbookThemes,
} from "../src/components/dev/lookbook";

const root = resolve(import.meta.dirname, "..");
const dir = join(root, LOOKBOOK_DIR);
const fresh = `${dir}.new`;
const at = process.argv.indexOf("--base");
const base = (at < 0 ? "http://localhost:4321" : (process.argv[at + 1] ?? "")).replace(/\/$/, "");
const git = (...args: string[]) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

const run: LookbookRun = {
  generated: new Date().toISOString(),
  commit: git("rev-parse", "--short=8", "HEAD"),
  dirty: git("status", "--porcelain") !== "",
};

await rm(fresh, { recursive: true, force: true });
await mkdir(fresh, { recursive: true });

const jobs = lookbookPages.flatMap((page) =>
  lookbookSizes.flatMap((size) => lookbookThemes.map((theme) => ({ page, size, theme }))),
);
const browser = await chromium.launch();

async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { page, size, theme } = job;
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      reducedMotion: "reduce",
    });
    await context.addInitScript((theme) => {
      localStorage.setItem("etc-theme", theme);
      localStorage.setItem("etc-statue-software", "1");
    }, theme);
    const tab = await context.newPage();
    const response = await tab.goto(`${base}${page.path}`, { timeout: 180_000 });
    if (!response?.ok()) throw new Error(`${page.path} answered ${response?.status()}`);
    if (page.statue)
      await tab
        .locator("[data-statue-canvas][data-ready]")
        .waitFor({ state: "attached", timeout: 60_000 });
    await tab.evaluate(() => document.fonts.ready.then(() => undefined));
    await tab.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => undefined);
    const png = await tab.screenshot({ animations: "disabled" });
    await sharp(png)
      .webp({ quality: 85 })
      .toFile(join(fresh, lookbookFile(page.id, size.id, theme)));
    await context.close();
  }
}

try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}

await writeFile(join(fresh, "run.json"), `${JSON.stringify(run, null, 2)}\n`);
await rm(dir, { recursive: true, force: true });
await rename(fresh, dir);
console.log(`Lookbook taken at ${run.generated}. See ${base}/__dev/lookbook/`);
