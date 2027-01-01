import { type Box, ruleFor } from "../../landing/story/seat";
import type { Tweak } from "../../landing/story/tweaks";
import { HERO_PATH } from "./paths";

export type HeroEntry = {
  id: string;
  tweak: Tweak;
  box: Box;
  moved: boolean;
  seat: boolean;
};

export type Scene = { stop: number; title: string };

export type Rotation = { kind: "own" } | { kind: "same"; yaw: number; pitch: number; d: number };

export type SceneLines = { scene: Scene; rotation: Rotation; entries: HeroEntry[] };

const round = (n: number, places: number) => Number(n.toFixed(places));

/** Must round as `pnpm landing:poses` does, four places and five for the lens. */
export function tidy(w: Tweak): Tweak {
  return {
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
  };
}

export function camText(w: Tweak): string {
  const c = tidy(w).cam;
  return `{ t: [${c.t.join(", ")}], d: ${c.d}, yaw: ${c.yaw}, pitch: ${c.pitch}, spin: ${c.spin}, roll: ${c.roll} }`;
}

export function lensText(w: Tweak): string {
  const l = tidy(w).lens;
  return `{ cx: ${l.cx}, cy: ${l.cy}, sy: ${l.sy} }`;
}

export function tweakText(w: Tweak): string {
  const t = tidy(w);
  const text = t.text?.offset ? `, text: { offset: ${t.text.offset} }` : "";
  const fits = Object.entries(t.fits ?? {})
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");
  const seat = t.seat === false ? ", seat: false" : "";
  return `{ stop: ${t.stop}, aspect: ${t.aspect}, cam: ${camText(t)}, lens: ${lensText(t)}${text}${seat}${fits ? `, fits: { ${fits} }` : ""} }`;
}

export function entryLine(e: HeroEntry): string {
  const box = e.box.map((n) => n.toFixed(3)).join(" ");
  const seat = e.seat ? "seat moves her" : "seat leaves her";
  return `${e.id} ${tweakText(e.tweak)} // ${e.moved ? "moved" : "untouched"}, box ${box}, ${seat}`;
}

function rotationLine(r: Rotation): string {
  if (r.kind === "own")
    return "rotation: each screen's own camera, as shipped, so a line changes only where she is and how big";
  return `rotation: the same on every screen, the camera at yaw ${round(r.yaw, 4)}, pitch ${round(r.pitch, 4)} and distance ${round(r.d, 4)}`;
}

const CAM_LINE =
  "cam and lens are changes to the computed framing, as tweaks.ts applies them: offsets, with cam.d and lens.sy as ratios";
const BOX_LINE =
  "box is her bounds on the canvas: left top right bottom, in shares of its width and height";
const TEXT_LINE =
  "text.offset is where the shipped page rests the stop's text on that screen, a share of its height, kept as it is";

const seatOf = (stop: number) => ruleFor(stop).kind;
const hasText = (entries: HeroEntry[]) => entries.some((e) => e.tweak.text?.offset);

export function copyText(entries: HeroEntry[], rotation: Rotation, scene: Scene): string {
  const { stop, title } = scene;
  return [
    `poses for scene ${stop}, ${title}, from ${HERO_PATH}, one line per screen: its size, the stop ${stop} entry for TWEAKS in src/components/landing/story/poses.ts, then a comment`,
    CAM_LINE,
    `each entry is her pose as drawn. A moved one is marked seat: false and stands as it is. Any other gives the camera, and the stop's seat (SEAT.stops[${stop}] in seat.ts, ${seatOf(stop)}) places her`,
    BOX_LINE,
    ...(hasText(entries) ? [TEXT_LINE] : []),
    rotationLine(rotation),
    ...entries.map(entryLine),
  ].join("\n");
}

export function sceneLine(scene: Scene): string {
  return `scene ${scene.stop}, ${scene.title}, seat ${seatOf(scene.stop)}`;
}

export function everyText(scenes: SceneLines[]): string {
  return [
    `poses from ${HERO_PATH} for every scene with something moved, grouped by scene, one line per screen: its size, the entry for TWEAKS in src/components/landing/story/poses.ts, then a comment`,
    CAM_LINE,
    "each entry is her pose as drawn. A moved one is marked seat: false and stands as it is. Any other gives the camera, and its stop's seat (SEAT.stops in seat.ts, named in each heading) places her",
    BOX_LINE,
    ...(scenes.some((s) => hasText(s.entries)) ? [TEXT_LINE] : []),
    ...scenes.flatMap((s) => [
      "",
      sceneLine(s.scene),
      rotationLine(s.rotation),
      ...s.entries.map(entryLine),
    ]),
  ].join("\n");
}
