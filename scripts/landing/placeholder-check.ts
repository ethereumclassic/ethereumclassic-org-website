import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { type Browser, chromium, type Page } from "@playwright/test";
import sharp from "sharp";
import type { Theme } from "./scene-page";

export type Screen = { width: number; height: number };

export const SWEEP: Screen[] = [
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 844, height: 390 },
  { width: 768, height: 1024 },
  { width: 850, height: 1316 },
  { width: 1095, height: 1316 },
  { width: 1280, height: 720 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
  { width: 3440, height: 1440 },
];

export const THRESHOLD = 0.5;

type Mask = { width: number; height: number; ink: Uint8Array };

async function maskOf(png: Buffer, ground: number[]): Promise<Mask> {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const ink = new Uint8Array(info.width * info.height);
  for (let i = 0; i < ink.length; i++) {
    let off = 0;
    for (let k = 0; k < 3; k++)
      off += Math.abs((data[i * 3 + k] as number) - (ground[k] as number));
    ink[i] = off > 48 ? 1 : 0;
  }
  return { width: info.width, height: info.height, ink };
}

function grown(m: Mask): Uint8Array {
  const { width: w, height: h, ink } = m;
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!ink[y * w + x]) continue;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < w && yy < h) out[yy * w + xx] = 1;
        }
      }
    }
  }
  return out;
}

function diff(a: Mask, b: Mask): { raw: number; off: number } {
  const nearA = grown(a);
  const nearB = grown(b);
  let either = 0;
  let one = 0;
  let far = 0;
  for (let i = 0; i < a.ink.length; i++) {
    const x = a.ink[i] as number;
    const y = b.ink[i] as number;
    if (x || y) either++;
    if (x !== y) one++;
    if ((x && !nearB[i]) || (y && !nearA[i])) far++;
  }
  const pc = (n: number) => (either ? (100 * n) / either : 100);
  return { raw: pc(one), off: pc(far) };
}

function bounds(m: Mask): [number, number, number, number] {
  let x0 = m.width;
  let y0 = m.height;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < m.height; y++) {
    for (let x = 0; x < m.width; x++) {
      if (!m.ink[y * m.width + x]) continue;
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
  }
  return [x0, y0, x1, y1];
}

function drift(from: Mask, to: Mask): { dx: number; dy: number; scale: number } {
  const [a0, b0, a1, b1] = bounds(from);
  const [c0, d0, c1, d1] = bounds(to);
  return {
    dx: Math.round((c0 + c1 - a0 - a1) / 2),
    dy: Math.round((d0 + d1 - b0 - b1) / 2),
    scale: (d1 - d0) / Math.max(1, b1 - b0),
  };
}

async function ground(page: Page): Promise<number[]> {
  return page.evaluate(() => {
    const probe = document.createElement("div");
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue("--statue-bg");
    document.body.append(probe);
    const rgb = getComputedStyle(probe).color.match(/\d+/g)?.map(Number) ?? [0, 0, 0];
    probe.remove();
    return rgb.slice(0, 3);
  });
}

export type Row = Screen & {
  theme: Theme;
  first: { raw: number; off: number };
  settled: { dx: number; dy: number; scale: number };
  ink: number;
};

export type Options = {
  screens?: Screen[];
  dpr?: number;
  nudge?: number;
  shots?: string;
};

async function measure(
  browser: Browser,
  url: string,
  screen: Screen,
  theme: Theme,
  opts: Options,
): Promise<Row> {
  const context = await browser.newContext({
    viewport: screen,
    deviceScaleFactor: opts.dpr ?? 1,
    colorScheme: theme,
  });
  await context.addInitScript((t) => {
    localStorage.setItem("etc-theme", t);
    localStorage.setItem("etc-statue-software", "1");
  }, theme);
  const page = await context.newPage();
  try {
    await page.clock.install({ time: new Date("2026-10-27T00:00:00Z") });
    await page.clock.pauseAt(new Date("2026-10-27T00:00:01Z"));
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120_000 });
    await page.waitForSelector("[data-story-stage] astro-island:not([ssr])", { state: "attached" });
    await page.evaluate(() => window.dispatchEvent(new Event("wheel")));
    await page.waitForSelector("[data-statue-canvas][data-ready]", { timeout: 120_000 });
    await page.addStyleTag({
      content:
        ".steps, .marquee, [data-site-header], astro-dev-toolbar { visibility: hidden !important }",
    });
    if (opts.nudge) {
      await page.addStyleTag({ content: `.statue-placeholder { translate: ${opts.nudge}px 0 }` });
    }
    const bg = await ground(page);
    const only = async (hidden: string, name: string) => {
      const tag = await page.addStyleTag({
        content: `${hidden} { visibility: hidden !important }`,
      });
      const png = await page.screenshot({ timeout: 120_000 });
      if (opts.shots) {
        await writeFile(
          join(opts.shots, `${screen.width}x${screen.height}-${theme}-${name}.png`),
          png,
        );
      }
      const mask = await maskOf(png, bg);
      await tag.evaluate((el) => (el as Element).remove());
      return mask;
    };
    const placeholder = await only(".statue-canvas", "placeholder");
    const first = await only(".statue-placeholder", "first");
    await page.clock.resume();
    await page.waitForTimeout(6000);
    // Pause again, as a canvas drawing every frame starves the screenshot.
    await page.clock.pauseAt(new Date((await page.evaluate(() => Date.now())) + 1000));
    const settled = await only(".statue-placeholder", "settled");
    return {
      ...screen,
      theme,
      first: diff(placeholder, first),
      settled: drift(placeholder, settled),
      ink: placeholder.ink.reduce((s, v) => s + v, 0),
    };
  } finally {
    await context.close();
  }
}

export async function checkSweep(url: string, opts: Options = {}): Promise<boolean> {
  const screens = opts.screens ?? SWEEP;
  if (opts.shots) await mkdir(opts.shots, { recursive: true });
  const browser = await chromium.launch({
    args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const rows: Row[] = [];
  try {
    // A dev server optimises its dependencies on the first visit and reloads the page, so do that
    // here first.
    const warmth = await browser.newContext();
    await warmth.addInitScript(() => localStorage.setItem("etc-statue-software", "1"));
    const warm = await warmth.newPage();
    await warm.goto(url, { waitUntil: "domcontentloaded", timeout: 120_000 });
    await warm.waitForSelector("[data-statue-canvas][data-ready]", { timeout: 120_000 });
    await warm.waitForTimeout(3000);
    await warmth.close();
    for (const theme of ["dark", "light"] as const) {
      for (const screen of screens) rows.push(await measure(browser, url, screen, theme, opts));
    }
  } finally {
    await browser.close();
  }
  const pad = (s: string | number, n: number) => String(s).padStart(n);
  console.log(`\nfirst frame against the placeholder, % of ink (fails over ${THRESHOLD} off),`);
  console.log("and where the settled hero pose leaves her (centre moved in px, height scaled)\n");
  console.log("screen       theme    raw    off     dx     dy  scale");
  let ok = true;
  for (const r of rows) {
    const bad = r.first.off > THRESHOLD || r.ink < 1000;
    if (bad) ok = false;
    console.log(
      [
        `${r.width}x${r.height}`.padEnd(12),
        r.theme.padEnd(5),
        pad(r.first.raw.toFixed(2), 6),
        pad(r.first.off.toFixed(2), 6),
        pad(r.settled.dx, 6),
        pad(r.settled.dy, 6),
        pad(r.settled.scale.toFixed(2), 6),
        bad ? " FAIL" : "",
      ].join(" "),
    );
  }
  console.log(ok ? "\nevery first frame is the placeholder" : "\nsome first frames are off");
  return ok;
}
