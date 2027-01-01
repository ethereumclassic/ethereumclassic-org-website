export const TURN = {
  /** Radians she turns per px of drag across, a half turn in about a phone's width. */
  yawPerPx: 0.008,
  tiltPerPx: 0.004,
  /**
   * How far round, in radians. Past these the large triangles behind her hair and back show. From
   * the scales side her back is already a flat edge at 1.2, so that side stops well short.
   */
  round: { scales: 0.65, sword: 1 },
  tiltMax: 0.3,
  slop: 6,
  back: 0.6,
};

export type Gesture = "turn" | "scroll";

export function gestureOf(dx: number, dy: number, touch: boolean): Gesture | null {
  if (Math.hypot(dx, dy) < TURN.slop) return null;
  return touch && Math.abs(dy) >= Math.abs(dx) ? "scroll" : "turn";
}

export type TurnRange = { least: number; most: number; lowest: number };

export function turnRange(from: number): Pick<TurnRange, "least" | "most"> {
  return {
    least: Math.min(0, from - TURN.round.scales),
    most: Math.max(0, from + TURN.round.sword),
  };
}

export interface Turn {
  drag(dx: number, dy: number, range: TurnRange): void;
  home(now: number): boolean;
  at(now: number): { yaw: number; tilt: number };
  moving(): boolean;
}

export function createTurn(reduced: boolean): Turn {
  let yaw = 0;
  let tilt = 0;
  let from: { yaw: number; tilt: number; at: number } | null = null;
  return {
    drag(dx, dy, { least, most, lowest }) {
      from = null;
      yaw = Math.max(least, Math.min(most, yaw + dx * TURN.yawPerPx));
      const floor = Math.max(-TURN.tiltMax, lowest);
      tilt = Math.max(floor, Math.min(TURN.tiltMax, tilt + dy * TURN.tiltPerPx));
    },
    home(now) {
      if (from) return true;
      if (!yaw && !tilt) return false;
      if (reduced) {
        yaw = 0;
        tilt = 0;
      } else {
        from = { yaw, tilt, at: now };
      }
      return true;
    },
    at(now) {
      if (from) {
        const t = Math.min(1, Math.max(0, (now - from.at) / 1000 / TURN.back));
        const left = (1 - t) ** 3;
        yaw = from.yaw * left;
        tilt = from.tilt * left;
        if (t >= 1) from = null;
      }
      return { yaw, tilt };
    },
    moving: () => from !== null,
  };
}
