import type { Cam } from "./cams";
import { TWEAKS } from "./poses";

export type Pose = {
  stop: number;
  aspect: number;
  cam: {
    t: [number, number, number];
    d: number;
    yaw: number;
    pitch: number;
    spin: number;
    roll: number;
  };
  lens: { cx: number; cy: number; sy: number };
};

export type Tweak = Pick<Pose, "stop" | "aspect" | "cam" | "lens"> & {
  text?: { offset: number };
  seat?: false;
  fits?: { maxWidth?: number; maxHeight?: number };
};

export type Size = { w: number; h: number };

export const TWEAK_FADE = 0.7;

export function poseFor(
  cam: Cam,
  lens: { cx: number; cy: number; sy: number },
  stop: number,
  aspect: number,
): Pose {
  return {
    stop,
    aspect,
    cam: { t: cam.t, d: cam.d, yaw: cam.yaw, pitch: cam.pitch, spin: cam.spin ?? 0, roll: 0 },
    lens: { cx: lens.cx, cy: lens.cy, sy: lens.sy },
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Blend = Tweak & { held?: number };
const heldOf = (w: Blend) => w.held ?? (w.seat === false ? 1 : 0);

function mix(a: Tweak, b: Tweak, t: number): Blend {
  return {
    held: lerp(heldOf(a), heldOf(b), t),
    stop: a.stop,
    ...(a.fits ? { fits: a.fits } : {}),
    aspect: Math.exp(lerp(Math.log(a.aspect), Math.log(b.aspect), t)),
    cam: {
      t: a.cam.t.map((v, k) => lerp(v, b.cam.t[k] as number, t)) as Tweak["cam"]["t"],
      d: Math.exp(lerp(Math.log(a.cam.d), Math.log(b.cam.d), t)),
      yaw: lerp(a.cam.yaw, b.cam.yaw, t),
      pitch: lerp(a.cam.pitch, b.cam.pitch, t),
      spin: lerp(a.cam.spin, b.cam.spin, t),
      roll: lerp(a.cam.roll, b.cam.roll, t),
    },
    lens: {
      cx: lerp(a.lens.cx, b.lens.cx, t),
      cy: lerp(a.lens.cy, b.lens.cy, t),
      sy: Math.exp(lerp(Math.log(a.lens.sy), Math.log(b.lens.sy), t)),
    },
    text: { offset: lerp(a.text?.offset ?? 0, b.text?.offset ?? 0, t) },
  };
}

function familyFor(stop: number, list: readonly Tweak[], size?: Size): Tweak[] {
  const own = list.filter((w) => w.stop === stop);
  const kind = (w: Tweak) =>
    (w.fits?.maxHeight !== undefined ? 2 : 0) + (w.fits?.maxWidth !== undefined ? 1 : 0);
  const fits = (w: Tweak) =>
    !w.fits ||
    Boolean(
      size &&
        size.w <= (w.fits.maxWidth ?? Number.POSITIVE_INFINITY) &&
        size.h <= (w.fits.maxHeight ?? Number.POSITIVE_INFINITY),
    );
  const best = Math.max(-1, ...own.filter(fits).map(kind));
  return own.filter((w) => fits(w) && kind(w) === best);
}

export function tweakFor(
  stop: number,
  aspect: number,
  list: readonly Tweak[] = TWEAKS,
  size?: Size,
): { tweak: Tweak; weight: number; held: number } | null {
  const own = familyFor(stop, list, size).sort((a, b) => a.aspect - b.aspect);
  const first = own[0];
  const last = own.at(-1);
  if (!first || !last) return null;
  const la = Math.log(aspect);
  if (la <= Math.log(first.aspect)) {
    const weight = Math.max(0, 1 - (Math.log(first.aspect) - la) / TWEAK_FADE);
    return weight > 0 ? { tweak: first, weight, held: weight * heldOf(first) } : null;
  }
  if (la >= Math.log(last.aspect)) {
    const weight = Math.max(0, 1 - (la - Math.log(last.aspect)) / TWEAK_FADE);
    return weight > 0 ? { tweak: last, weight, held: weight * heldOf(last) } : null;
  }
  for (let i = 1; i < own.length; i++) {
    const a = own[i - 1] as Tweak;
    const b = own[i] as Tweak;
    if (la <= Math.log(b.aspect)) {
      const t = (la - Math.log(a.aspect)) / Math.max(1e-9, Math.log(b.aspect) - Math.log(a.aspect));
      const tweak = mix(a, b, t);
      return { tweak, weight: 1, held: heldOf(tweak) };
    }
  }
  return null;
}

export function applyTweak(base: Pose, tweak: Tweak, weight: number): Pose {
  const w = weight;
  return {
    stop: base.stop,
    aspect: base.aspect,
    cam: {
      t: base.cam.t.map((v, k) => v + w * (tweak.cam.t[k] as number)) as Pose["cam"]["t"],
      d: base.cam.d * tweak.cam.d ** w,
      yaw: base.cam.yaw + w * tweak.cam.yaw,
      pitch: base.cam.pitch + w * tweak.cam.pitch,
      spin: base.cam.spin + w * tweak.cam.spin,
      roll: base.cam.roll + w * tweak.cam.roll,
    },
    lens: {
      cx: base.lens.cx + w * tweak.lens.cx,
      cy: base.lens.cy + w * tweak.lens.cy,
      sy: base.lens.sy * tweak.lens.sy ** w,
    },
  };
}

export function tweakOf(base: Pose, tuned: Pose, text?: { offset: number }): Tweak {
  return {
    stop: tuned.stop,
    aspect: tuned.aspect,
    cam: {
      t: tuned.cam.t.map((v, k) => v - (base.cam.t[k] as number)) as Tweak["cam"]["t"],
      d: tuned.cam.d / base.cam.d,
      yaw: tuned.cam.yaw - base.cam.yaw,
      pitch: tuned.cam.pitch - base.cam.pitch,
      spin: tuned.cam.spin - base.cam.spin,
      roll: tuned.cam.roll - base.cam.roll,
    },
    lens: {
      cx: tuned.lens.cx - base.lens.cx,
      cy: tuned.lens.cy - base.lens.cy,
      sy: tuned.lens.sy / base.lens.sy,
    },
    ...(text?.offset ? { text } : {}),
  };
}

export function textOffsetFor(stop: number, size: Size, list: readonly Tweak[] = TWEAKS): number {
  const found = tweakFor(stop, size.w / size.h, list, size);
  return found ? (found.tweak.text?.offset ?? 0) * found.weight : 0;
}
