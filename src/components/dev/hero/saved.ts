import { HERO_CAM } from "../../landing/story/picture";
import { type HeroCam, heroCam, type Place } from "./pose";
import { FIRST_SCREEN, SIZES, sizeId } from "./sizes";

export const STORE = "etc-hero-lab";

export type Turn = { yaw?: number; pitch?: number; d?: number };

export type SceneState = {
  places: Record<string, Place>;
  same: boolean;
  turn: Turn;
  cam: HeroCam | null;
};

export type Saved = {
  scene: number;
  scenes: Record<string, SceneState>;
  screen: string;
};

export const BLANK: SceneState = { places: {}, same: false, turn: {}, cam: null };

export const sceneOf = (saved: Saved, stop: number): SceneState => saved.scenes[stop] ?? BLANK;

export const changed = (state: SceneState): boolean =>
  state.same || Object.keys(state.places).length > 0;

export function withScene(saved: Saved, stop: number, state: SceneState): Saved {
  return { ...saved, scenes: { ...saved.scenes, [stop]: state } };
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

function readPlaces(v: unknown): Record<string, Place> {
  const places: Record<string, Place> = {};
  if (!isObject(v)) return places;
  for (const [id, p] of Object.entries(v)) {
    if (isObject(p) && isNumber(p.x) && isNumber(p.y) && isNumber(p.h) && p.h > 0) {
      places[id] = { x: p.x, y: p.y, h: p.h };
    }
  }
  return places;
}

function readTurn(v: unknown): Turn {
  if (!isObject(v)) return {};
  return {
    ...(isNumber(v.yaw) ? { yaw: v.yaw } : {}),
    ...(isNumber(v.pitch) ? { pitch: v.pitch } : {}),
    ...(isNumber(v.d) && v.d > 0 ? { d: v.d } : {}),
  };
}

function readCam(v: unknown): HeroCam | null {
  if (!isObject(v) || !Array.isArray(v.t) || v.t.length !== 3 || !v.t.every(isNumber)) return null;
  const { d, yaw, pitch, spin, roll } = v;
  if (!isNumber(d) || d <= 0 || !isNumber(yaw) || !isNumber(pitch)) return null;
  return {
    t: v.t as HeroCam["t"],
    d,
    yaw,
    pitch,
    spin: isNumber(spin) ? spin : 0,
    roll: isNumber(roll) ? roll : 0,
  };
}

function readScenes(v: unknown, count: number): Saved["scenes"] {
  const scenes: Saved["scenes"] = {};
  if (!isObject(v)) return scenes;
  for (const [stop, s] of Object.entries(v)) {
    if (!isObject(s) || !/^\d+$/.test(stop) || Number(stop) >= count) continue;
    scenes[stop] = {
      places: readPlaces(s.places),
      same: s.same === true,
      turn: readTurn(s.turn),
      cam: readCam(s.cam),
    };
  }
  return scenes;
}

function oldCam(rotation: unknown): HeroCam | null {
  if (rotation === "picture") return { ...HERO_CAM, spin: HERO_CAM.spin ?? 0, roll: 0 };
  const size = SIZES.find((s) => sizeId(s) === rotation);
  return size && sizeId(size) !== "1440x900" ? heroCam(size) : null;
}

export function readSaved(raw: string | null, count: number): Saved {
  const start: Saved = { scene: 0, scenes: {}, screen: FIRST_SCREEN };
  let data: unknown;
  try {
    data = JSON.parse(raw ?? "{}");
  } catch {
    return start;
  }
  if (!isObject(data)) return start;
  const kept = SIZES.find((s) => sizeId(s) === data.screen);
  const screen = kept ? sizeId(kept) : FIRST_SCREEN;
  if (!isObject(data.scenes)) {
    if (!("places" in data) && !("rotation" in data)) return { ...start, screen };
    const same = data.rotation !== "own";
    const cam = same ? oldCam(data.rotation) : null;
    return {
      scene: 0,
      scenes: { 0: { ...BLANK, places: readPlaces(data.places), same, cam } },
      screen,
    };
  }
  const scene = isNumber(data.scene) ? Math.max(0, Math.min(count - 1, Math.round(data.scene))) : 0;
  return { scene, scenes: readScenes(data.scenes, count), screen };
}

const ENTRY = /^(\d+x\d+) \{ stop: (\d+),.*\/\/ (moved|untouched), box (\S+) (\S+) (\S+) (\S+),/;
const SAME =
  /^rotation: the same on every screen, the camera at yaw (\S+), pitch (\S+) and distance (\S+)$/;
const HEADING = /^(?:poses for )?scene (\d+),/;

function readCopied(text: string): Record<string, unknown> {
  const scenes: Record<string, { places: Record<string, Place>; same: boolean; turn: Turn }> = {};
  const at = (stop: string) => {
    scenes[stop] ??= { places: {}, same: false, turn: {} };
    return scenes[stop];
  };
  let stop: string | null = null;
  for (const line of text.split("\n").map((l) => l.trim())) {
    const heading = HEADING.exec(line);
    if (heading) stop = heading[1] as string;
    const same = SAME.exec(line);
    if (same && stop !== null) {
      const [yaw, pitch, d] = same.slice(1).map(Number) as [number, number, number];
      Object.assign(at(stop), { same: true, turn: { yaw, pitch, d } });
    }
    const entry = ENTRY.exec(line);
    if (!entry) continue;
    const scene = at(entry[2] as string);
    if (entry[3] !== "moved") continue;
    const [l, t, r, b] = entry.slice(4).map(Number) as [number, number, number, number];
    scene.places[entry[1] as string] = { x: (l + r) / 2, y: (t + b) / 2, h: b - t };
  }
  return scenes;
}

export function readPositions(text: string, count: number): Saved["scenes"] | null {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    data = readCopied(text);
  }
  const scenes = readScenes(isObject(data) && isObject(data.scenes) ? data.scenes : data, count);
  return Object.keys(scenes).length ? scenes : null;
}

export function withPositions(saved: Saved, scenes: Saved["scenes"]): Saved {
  return { ...saved, scenes: { ...saved.scenes, ...scenes } };
}
