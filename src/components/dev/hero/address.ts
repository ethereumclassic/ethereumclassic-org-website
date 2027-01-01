import type { Place } from "./pose";
import type { Turn } from "./saved";

type Theme = "light" | "dark";
type Size = { w: number; h: number };

const reader = (search: string) => {
  const params = new URLSearchParams(search);
  const num = (key: string): number | undefined => {
    const raw = params.get(key);
    const n = raw === null || raw.trim() === "" ? Number.NaN : Number(raw);
    return Number.isFinite(n) ? n : undefined;
  };
  const theme = params.get("theme");
  return { params, num, theme: theme === "light" || theme === "dark" ? (theme as Theme) : null };
};

const part = <K extends string>(key: K, n: number | undefined) =>
  (n === undefined ? {} : { [key]: n }) as { [P in K]?: number };

export type ViewAsked = {
  scene: number;
  size: Size | null;
  place: Partial<Place>;
  same: boolean;
  turn: Turn;
  theme: Theme | null;
  nested: boolean;
};

export function readViewAsked(search: string): ViewAsked {
  const { params, num, theme } = reader(search);
  const w = num("w");
  const h = num("h");
  const size = num("size");
  const d = num("d");
  const turn: Turn = {
    ...part("yaw", num("yaw")),
    ...part("pitch", num("pitch")),
    ...part("d", d !== undefined && d > 0 ? d : undefined),
  };
  return {
    scene: Math.max(0, Math.round(num("scene") ?? 0)),
    size: w && h && w > 0 && h > 0 ? { w: Math.round(w), h: Math.round(h) } : null,
    place: {
      ...part("x", num("x")),
      ...part("y", num("y")),
      ...part("h", size !== undefined && size > 0 ? size : undefined),
    },
    same: params.get("same") === "1" || Object.keys(turn).length > 0,
    turn,
    theme,
    nested: params.has("nested"),
  };
}

export type LabAsked = {
  scene: number | null;
  sheet: "screens" | "scenes" | null;
  screen: Size | null;
  cell: number | null;
  theme: Theme | null;
  positions: string | null;
  any: boolean;
};

export function readLabAsked(search: string): LabAsked {
  const { params, num, theme } = reader(search);
  const scene = num("scene");
  const cell = num("cell");
  const at = /^(\d+)x(\d+)$/.exec(params.get("screen") ?? "");
  const screen = at ? { w: Number(at[1]), h: Number(at[2]) } : null;
  const sheet = params.get("sheet") === "1";
  const positions = params.get("positions");
  return {
    scene: scene === undefined ? null : Math.max(0, Math.round(scene)),
    sheet: sheet ? (screen ? "scenes" : "screens") : null,
    screen,
    cell: cell !== undefined && cell > 0 ? cell : null,
    theme,
    positions,
    any:
      scene !== undefined ||
      sheet ||
      screen !== null ||
      cell !== undefined ||
      theme !== null ||
      positions !== null,
  };
}
