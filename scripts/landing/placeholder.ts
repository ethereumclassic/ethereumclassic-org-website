// pnpm landing:placeholder [--source scene|<image>] [--dir dist]
// pnpm landing:placeholder --check [--url <landing>] [--dir dist] [--screens 850x1316,...]
//                                  [--dpr 1] [--nudge <px>] [--shots <folder>]
//
// The one source of the landing hero's first picture and its place. It writes:
//
//   src/assets/landing/statue/placeholder.svg
//                     the hero picture as cells, one per square of its grid
//                     (GRID_COLS by GRID_ROWS in story/picture.ts), a path per theme filled from
//                     CSS. The page lays it in the statue box (.statue-box in
//                     landing/story.css), and the renderer's first frame draws
//                     the same cells in the same place.
//   src/assets/landing/statue/hero-<theme>.webp
//                     the same picture finished, for the hero without JS or
//                     WebGL, laid in the box.
//   src/assets/landing/statue/stop<n>-<shape>-<theme>.webp
//                     each later stop of the story, as the page frames it at
//                     1440 by 900 (wide) and 390 by 844 at 2x (tall), for the
//                     scroll story without JS. These need a finished build in
//                     --dir (pnpm build) and are skipped with a note without.
//
// --source picks where the hero picture comes from. `scene`, the default,
// renders it from the page's own statue scene in headless Chromium with
// SwiftShader's WebGL at 1x, the intro held at its first stage for the cells
// and at its end for the stills, with no motion and no hand tuning. Any other
// value is an image file (PNG, JPEG, WebP, AVIF, SVG), for example
//
//   pnpm landing:placeholder --source ~/statue.png
//
// fitted whole into the picture's grid and centred. Its transparency is the
// ground, or for an opaque image the colour of its top left pixel. Its
// luminance is the tone, lit is ink on the dark page and shadow is ink on the
// light one as the scene has it, and the cells and stills are dithered with
// the shader's interleaved gradient noise. The same inputs give the same bytes
// either way.
//
// --check sweeps eleven screens from 390 by 844 to 3440 by 1440 in both
// themes (placeholder-check.ts). On each it shoots the placeholder alone and
// the renderer's first frame alone, prints how much ink differs, and exits 1
// when more than 0.5% of it has no ink of the other within a pixel, which cell
// edges rounded apart never reach and a one-pixel shift does. It also prints
// how far the settled hero ends up from the placeholder. It runs against --url
// (a dev server, `astro dev --port 4390`) or else a build in --dir. --screens
// narrows the sweep, --dpr sets the device pixel ratio (1 by default), --nudge
// moves the placeholder sideways to see the check fail and --shots keeps the
// screenshots. Run it with PLAYWRIGHT_BROWSERS_PATH set as `pnpm test:nix` does.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { type Browser, chromium } from "@playwright/test";
import sharp from "sharp";
import { COLS, GRID_COLS, GRID_ROWS, ROWS } from "../../src/components/landing/story/picture";
import { option, serve } from "./browser";
import { checkSweep } from "./placeholder-check";
import { type Colours, drawPicture, openScene, statueColours, type Theme } from "./scene-page";

const out = resolve("src/assets/landing/statue");
const dir = resolve(option("dir", "dist"));
const source = option("source", "scene");
const themes = ["dark", "light"] as const;

const STILL_ROWS = 1400;
const STILL_COLS = Math.round((STILL_ROWS * COLS) / ROWS);
const STILL_CELL = 2;
const webp = { quality: 72, effort: 6 } as const;

type Hero = { cells: boolean[][]; still: Buffer };

const rgbOf = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

async function inkCells(png: Buffer, ground: Colours): Promise<boolean[][]> {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  if (info.width !== GRID_COLS || info.height !== GRID_ROWS) {
    throw new Error(`expected ${GRID_COLS} by ${GRID_ROWS}, got ${info.width} by ${info.height}`);
  }
  const rgb = rgbOf(ground.bg);
  return Array.from({ length: GRID_ROWS }, (_, y) =>
    Array.from({ length: GRID_COLS }, (_, x) => {
      const i = (y * GRID_COLS + x) * 3;
      const off = [0, 1, 2].reduce(
        (sum, k) => sum + Math.abs((data[i + k] as number) - (rgb[k] as number)),
        0,
      );
      return off > 48;
    }),
  );
}

async function sceneHero(colours: Record<Theme, Colours>): Promise<Record<Theme, Hero>> {
  const browser = await launch();
  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 1600 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await openScene(page);
    const heroes = {} as Record<Theme, Hero>;
    for (const theme of themes) {
      await drawPicture(page, theme, colours[theme], GRID_COLS, GRID_ROWS, 0);
      const cells = await inkCells(await page.locator("canvas").screenshot(), colours[theme]);
      await drawPicture(page, theme, colours[theme], STILL_COLS, STILL_ROWS, 1);
      heroes[theme] = { cells, still: await page.locator("canvas").screenshot() };
    }
    await context.close();
    return heroes;
  } finally {
    await browser.close();
  }
}

/** Interleaved gradient noise. Must match the shader's per-cell threshold (story/shader.ts). */
function ign(x: number, y: number): number {
  const f = (v: number) => v - Math.floor(v);
  return f(52.9829189 * f(0.06711056 * x + 0.00583715 * y));
}

async function sample(file: string, w: number, h: number) {
  const meta = await sharp(file).metadata();
  const keyed = !meta.hasAlpha;
  let ground: number[] = [];
  if (keyed) {
    const { data } = await sharp(file)
      .extract({ left: 0, top: 0, width: 1, height: 1 })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    ground = [data[0] as number, data[1] as number, data[2] as number];
  }
  const { data } = await sharp(file)
    .ensureAlpha()
    .resize(w, h, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: "lanczos3",
    })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const tone = new Float64Array(w * h);
  const covered = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const [r, g, b, a] = [0, 1, 2, 3].map((k) => data[i * 4 + k] as number) as [
      number,
      number,
      number,
      number,
    ];
    const off = keyed
      ? Math.abs(r - (ground[0] as number)) +
        Math.abs(g - (ground[1] as number)) +
        Math.abs(b - (ground[2] as number))
      : 255;
    covered[i] = a / 255 >= 0.08 && off > 48 ? 1 : 0;
    tone[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return { tone, covered };
}

async function dither(file: string, theme: Theme, w: number, h: number): Promise<boolean[][]> {
  const { tone, covered } = await sample(file, w, h);
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => {
      const i = y * w + x;
      if (!covered[i]) return false;
      const v = theme === "light" ? 1 - (tone[i] as number) : (tone[i] as number);
      return v > ign(x, y);
    }),
  );
}

async function imageHero(
  file: string,
  colours: Record<Theme, Colours>,
): Promise<Record<Theme, Hero>> {
  if (!existsSync(file)) throw new Error(`no image at ${file}`);
  const heroes = {} as Record<Theme, Hero>;
  const sw = STILL_COLS / STILL_CELL;
  const sh = STILL_ROWS / STILL_CELL;
  for (const theme of themes) {
    const cells = await dither(file, theme, GRID_COLS, GRID_ROWS);
    const fine = await dither(file, theme, sw, sh);
    const ink = rgbOf(colours[theme].dot);
    const bg = rgbOf(colours[theme].bg);
    const raw = Buffer.alloc(sw * sh * 3);
    fine.flat().forEach((on, i) => {
      raw.set(on ? ink : bg, i * 3);
    });
    const still = await sharp(raw, { raw: { width: sw, height: sh, channels: 3 } })
      .resize(STILL_COLS, STILL_ROWS, { kernel: "nearest" })
      .png()
      .toBuffer();
    heroes[theme] = { cells, still };
  }
  return heroes;
}

function pathOf(cells: boolean[][]): string {
  let d = "";
  cells.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < row.length && row[x]) x++;
      d += `M${start} ${y}h${x - start}v1h-${x - start}z`;
    }
  });
  return d;
}

async function writeHero(heroes: Record<Theme, Hero>): Promise<void> {
  const paths: string[] = [];
  for (const theme of themes) {
    const { cells, still } = heroes[theme];
    paths.push(`<path class="statue-dots-${theme}" d="${pathOf(cells)}"/>`);
    const count = cells.flat().filter(Boolean).length;
    console.log(`placeholder ${theme}: ${count} ink cells of ${GRID_COLS * GRID_ROWS}`);
    const file = resolve(out, `hero-${theme}.webp`);
    await writeFile(file, await sharp(still).webp(webp).toBuffer());
    console.log(`wrote ${file}`);
  }
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${GRID_COLS}" height="${GRID_ROWS}" viewBox="0 0 ${GRID_COLS} ${GRID_ROWS}" preserveAspectRatio="none"`,
    ` shape-rendering="crispEdges" fill="currentColor" class="statue-placeholder" aria-hidden="true" focusable="false">`,
    ...paths,
    "</svg>\n",
  ].join("");
  const file = resolve(out, "placeholder.svg");
  await writeFile(file, svg);
  console.log(`wrote ${file}, ${svg.length} bytes`);
}

const shapes = {
  wide: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  tall: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 },
} as const;

async function stopPictures(browser: Browser): Promise<void> {
  const server = await serve(dir);
  try {
    for (const [shape, screen] of Object.entries(shapes)) {
      for (const theme of themes) {
        const context = await browser.newContext({
          ...screen,
          reducedMotion: "reduce",
          colorScheme: theme,
        });
        await context.addInitScript((t) => {
          localStorage.setItem("etc-theme", t);
          localStorage.setItem("etc-statue-software", "1");
        }, theme);
        const page = await context.newPage();
        await page.goto(server.url);
        await page.waitForSelector("[data-statue-canvas][data-ready]", { timeout: 60_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.addStyleTag({
          content:
            "body * { visibility: hidden !important } .statue-canvas { visibility: visible !important }",
        });
        const steps = await page
          .locator("[data-story-step]")
          .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top + window.scrollY));
        for (let stop = 1; stop < steps.length; stop++) {
          await page.evaluate((y) => window.scrollTo(0, y), steps[stop] as number);
          await page.waitForTimeout(600);
          const png = await page.locator("[data-statue-canvas]").screenshot();
          const file = resolve(out, `stop${stop}-${shape}-${theme}.webp`);
          await writeFile(file, await sharp(png).webp(webp).toBuffer());
          console.log(`wrote ${file}`);
        }
        await context.close();
      }
    }
  } finally {
    server.stop();
  }
}

function launch(): Promise<Browser> {
  return chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
}

const built = existsSync(resolve(dir, "index.html"));

if (process.argv.includes("--check")) {
  const asked = process.argv.includes("--url") ? option("url", "") : "";
  if (!asked && !built) {
    throw new Error(`--check needs --url <landing> or a build in ${dir}`);
  }
  const server = asked ? null : await serve(dir);
  try {
    const ok = await checkSweep(asked || (server?.url as string), {
      dpr: Number(option("dpr", "1")),
      nudge: Number(option("nudge", "0")),
      ...(process.argv.includes("--shots") ? { shots: resolve(option("shots", "")) } : {}),
      ...(process.argv.includes("--screens")
        ? {
            screens: option("screens", "")
              .split(",")
              .map((s) => s.split("x").map(Number))
              .map(([width = 0, height = 0]) => ({ width, height })),
          }
        : {}),
    });
    process.exitCode = ok ? 0 : 1;
  } finally {
    server?.stop();
  }
} else {
  await mkdir(out, { recursive: true });
  const colours = await statueColours();
  const heroes =
    source === "scene" ? await sceneHero(colours) : await imageHero(resolve(source), colours);
  await writeHero(heroes);
  if (!built) {
    console.log(`no build in ${dir}, the stops were not rendered (pnpm build, then run again)`);
  } else {
    const browser = await launch();
    try {
      await stopPictures(browser);
    } finally {
      await browser.close();
    }
  }
}
