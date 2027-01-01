// pnpm landing:poses <file.json> [--replace] turns poses copied from the ?tune tool into TWEAKS in
// story/poses.ts. --replace drops tweaks not being replaced.

import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { TWEAKS } from "../../src/components/landing/story/poses";
import { type Pose, type Tweak, tweakOf } from "../../src/components/landing/story/tweaks";

type Saved = Pose & {
  base?: Pose;
  text?: { top?: number; bottom?: number; offsetPx?: number; offset?: number };
  viewport?: { cssWidth?: number; cssHeight?: number; dpr?: number; breakpoint?: string };
  theme?: string;
  locale?: string;
  date?: string;
  note?: string;
  fits?: Tweak["fits"];
};

const file = process.argv[2];
if (!file) {
  console.error("usage: pnpm landing:poses <file.json> [--replace]");
  process.exit(1);
}

const isPose = (p: Pose | undefined): p is Pose =>
  Boolean(
    p &&
      Number.isInteger(p.stop) &&
      p.aspect > 0 &&
      p.cam?.t?.length === 3 &&
      [
        ...p.cam.t,
        p.cam.d,
        p.cam.yaw,
        p.cam.pitch,
        p.cam.spin,
        p.cam.roll,
        p.lens?.cx,
        p.lens?.cy,
        p.lens?.sy,
      ].every((n) => typeof n === "number" && Number.isFinite(n)),
  );

const input = JSON.parse(await readFile(resolve(file), "utf8")) as { poses?: Saved[] };
const incoming = input.poses ?? [];
for (const p of incoming) {
  if (!isPose(p)) throw new Error(`not a pose: ${JSON.stringify(p).slice(0, 200)}`);
  if (!isPose(p.base)) {
    throw new Error(
      `stop ${p.stop} at ${p.aspect} has no base framing; save it again with the current ?tune tool`,
    );
  }
}

const round = (n: number, places: number) => Number(n.toFixed(places));
const tidy = (w: Tweak): Tweak => ({
  stop: w.stop,
  aspect: round(w.aspect, 4),
  cam: {
    t: w.cam.t.map((n) => round(n, 4)) as Tweak["cam"]["t"],
    d: round(w.cam.d, 4),
    yaw: round(w.cam.yaw, 4),
    pitch: round(w.cam.pitch, 4),
    spin: round(w.cam.spin, 4),
    roll: round(w.cam.roll, 4),
  },
  lens: { cx: round(w.lens.cx, 5), cy: round(w.lens.cy, 5), sy: round(w.lens.sy, 5) },
  ...(w.text?.offset ? { text: { offset: round(w.text.offset, 4) } } : {}),
  ...(w.seat === false ? { seat: false as const } : {}),
  ...(w.fits ? { fits: w.fits } : {}),
});

type Entry = { tweak: Tweak; note: string };

const fromSaved = (p: Saved): Entry => {
  const offsetPx = p.text?.offsetPx;
  const height = p.viewport?.cssHeight;
  const offset = offsetPx && height ? offsetPx / height : (p.text?.offset ?? 0);
  const v = p.viewport;
  const note =
    p.note ??
    (v
      ? `${v.cssWidth} by ${v.cssHeight} at ${v.dpr}x, ${v.breakpoint}, ${[p.theme, p.locale, p.date?.slice(0, 10)].filter(Boolean).join(" ")}`
      : "");
  return {
    tweak: tidy({
      ...tweakOf(p.base as Pose, p, offset ? { offset } : undefined),
      ...(p.fits ? { fits: p.fits } : {}),
    }),
    note,
  };
};

const target = resolve("src/components/landing/story/poses.ts");
const source = await readFile(target, "utf8");
const listMatch = /export const TWEAKS: Tweak\[\] = \[([\s\S]*?)\n?\];/.exec(source);
if (!listMatch) throw new Error("could not find the TWEAKS list in poses.ts");
const oldNotes = [...(listMatch[1] ?? "").matchAll(/\/\/ (.*)\n\s*\{/g)].map((m) => m[1] ?? "");

const same = (a: Tweak, b: Tweak) =>
  a.stop === b.stop &&
  Math.abs(Math.log(a.aspect / b.aspect)) < 0.01 &&
  JSON.stringify(a.fits ?? null) === JSON.stringify(b.fits ?? null);
const added = incoming.map(fromSaved);
const kept: Entry[] = process.argv.includes("--replace")
  ? []
  : TWEAKS.map((tweak, i) => ({ tweak, note: oldNotes[i] ?? "" })).filter(
      (old) => !added.some((n) => same(old.tweak, n.tweak)),
    );
const all = [...kept, ...added].sort(
  (a, b) => a.tweak.stop - b.tweak.stop || a.tweak.aspect - b.tweak.aspect,
);

const entry = ({ tweak, note }: Entry) =>
  `${note ? `  // ${note}\n` : ""}  ${JSON.stringify(tweak)},\n`;
const list = all.length ? `[\n${all.map(entry).join("")}]` : "[]";
const next = source.replace(listMatch[0], `export const TWEAKS: Tweak[] = ${list};`);
await writeFile(target, next);
execFileSync(resolve("node_modules/.bin/biome"), ["format", "--write", target], {
  stdio: "ignore",
});
console.log(`poses.ts holds ${all.length} tweaks (${added.length} applied, ${kept.length} kept)`);
