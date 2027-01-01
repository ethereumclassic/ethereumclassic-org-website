// d3-force uses a fixed random seed and places nodes by index, so the same nodes in the same order
// always land in the same places.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { threadId } from "node:worker_threads";
import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3-force";
import { cacheMode } from "../build-cache";

export interface LayoutOptions {
  ticks?: number;
  distance?: number;
  charge?: number;
  gravity?: number;
  pinned?: number;
}

interface Body extends SimulationNodeDatum {
  index: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

const done = new Map<string, [number, number][]>();

// Layouts persist in Astro's cache folder, which Netlify keeps between builds. Render workers stop
// without an exit event, so each thread writes its own file as it goes.
const persist = import.meta.env?.MODE !== "test" && cacheMode() !== "off";
const cacheDir = process.env.NEOCLASSIC_CACHE_DIR ?? "node_modules/.astro";
const ownFile = join(
  cacheDir,
  `force-layouts-${import.meta.env?.DEV === true ? "dev" : threadId}.json`,
);
let stored: Map<string, [number, number][]> | undefined;
const used = new Map<string, [number, number][]>();
let unsaved = 0;
let timer: ReturnType<typeof setTimeout> | undefined;

function storedLayouts(): Map<string, [number, number][]> {
  if (!stored) {
    stored = new Map();
    const files = existsSync(cacheDir) ? readdirSync(cacheDir) : [];
    for (const name of files.filter((f) => /^force-layouts.*\.json$/.test(f))) {
      try {
        for (const [hash, coords] of Object.entries(
          JSON.parse(readFileSync(join(cacheDir, name), "utf8")) as Record<
            string,
            [number, number][]
          >,
        )) {
          stored.set(hash, coords);
        }
      } catch {
        // A file cut short by a stopped worker only costs this build time.
      }
    }
    process.once("exit", save);
  }
  return stored;
}

function save(): void {
  if (timer) clearTimeout(timer);
  timer = undefined;
  unsaved = 0;
  try {
    mkdirSync(dirname(ownFile), { recursive: true });
    writeFileSync(ownFile, JSON.stringify(Object.fromEntries(used)));
  } catch {
    // A cache that cannot be written only costs the next build time.
  }
}

function use(hash: string, coords: [number, number][]): void {
  used.set(hash, coords);
  if (++unsaved >= 250) save();
  else if (!timer) {
    timer = setTimeout(save, 500);
    timer.unref();
  }
}

export function forceLayout(
  count: number,
  links: readonly (readonly [number, number])[],
  options: LayoutOptions = {},
): [number, number][] {
  const key = `${count} ${JSON.stringify(options)} ${links.join(" ")}`;
  let coords = done.get(key);
  if (!coords) {
    if (done.size >= 20_000) done.clear();
    if (persist) {
      const hash = createHash("sha1").update(`${layoutVersion()} ${key}`).digest("base64url");
      coords = storedLayouts().get(hash) ?? runLayout(count, links, options);
      use(hash, coords);
    } else {
      coords = runLayout(count, links, options);
    }
    done.set(key, coords);
  }
  return coords;
}

function runLayout(
  count: number,
  links: readonly (readonly [number, number])[],
  options: LayoutOptions,
): [number, number][] {
  const { ticks = 300, distance = 40, charge = -60, gravity = 0.06 } = options;
  const bodies: Body[] = Array.from({ length: count }, (_, index) => ({ index }));
  if (options.pinned !== undefined && bodies[options.pinned]) {
    Object.assign(bodies[options.pinned], { fx: 0, fy: 0 });
  }
  const linkData: SimulationLinkDatum<Body>[] = links.map(([source, target]) => ({
    source,
    target,
  }));
  const simulation = forceSimulation(bodies)
    .force("link", forceLink<Body, SimulationLinkDatum<Body>>(linkData).distance(distance))
    .force(
      "charge",
      forceManyBody<Body>()
        .strength(charge)
        .distanceMax(distance * 12),
    )
    .force("collide", forceCollide<Body>(distance / 5))
    .force("x", forceX<Body>(0).strength(gravity))
    .force("y", forceY<Body>(0).strength(gravity))
    .stop();
  simulation.tick(ticks);
  return bodies.map((b) => [round(b.x ?? 0), round(b.y ?? 0)]);
}

let version: string | undefined;

/**
 * Hashes the source on disk, the same for a dev server and a build, where the compiled function
 * text differs.
 */
function layoutVersion(): string {
  if (version === undefined) {
    let source = runLayout.toString();
    try {
      source = readFileSync("src/graph/layout.ts", "utf8");
    } catch {
      // Run from elsewhere, the compiled function stands in for the file.
    }
    let d3 = "unknown";
    try {
      d3 = String(
        (
          JSON.parse(readFileSync("node_modules/d3-force/package.json", "utf8")) as {
            version?: unknown;
          }
        ).version,
      );
    } catch {
      // Without the version the code alone keys the layouts.
    }
    version = createHash("sha1").update(`${source}\0${d3}`).digest("base64url");
  }
  return version;
}
