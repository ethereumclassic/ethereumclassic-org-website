// Kept apart from frame.ts so the island can hand it to the engine without loading three.js.

import type { Room } from "./seat";
import { stepText, storySteps, textOffset } from "./text-offset";

export type Box = [number, number, number, number];

export function mirrored(): boolean {
  return document.documentElement.dir === "rtl";
}

export function measureAvoid(margin = 16): Box[][] {
  const canvas = document.querySelector("[data-statue-canvas]")?.getBoundingClientRect();
  const X = canvas?.left ?? 0;
  const W = canvas?.width || innerWidth;
  const H = innerHeight;
  // A right-to-left page shows the statue frame mirrored (story.css), so text boxes are mirrored
  // into canvas coordinates.
  const flip = mirrored();
  const head = document.querySelector("[data-site-header]")?.getBoundingClientRect();
  const range = document.createRange();
  return storySteps().map((step) => {
    const sr = step.getBoundingClientRect();
    const out: Box[] = head ? [[0, 0, 1, head.bottom / H]] : [];
    for (const el of step.querySelectorAll<HTMLElement>("[data-avoid]")) {
      // Measure the text before its tuned move, so the computed framing depends on the screen
      // alone and a tweak stays the same change.
      const moved = textOffset(el);
      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      const parts = el.matches("h1, h2, p, a")
        ? [el]
        : [...el.querySelectorAll("h1, h2, p, a, dl")];
      for (const part of parts) {
        range.selectNodeContents(part);
        const c = range.getBoundingClientRect();
        if (!c.width) continue;
        x0 = Math.min(x0, c.left);
        y0 = Math.min(y0, c.top);
        x1 = Math.max(x1, c.right);
        y1 = Math.max(y1, c.bottom);
      }
      if (x1 > x0) {
        const left = (x0 - X - margin) / W;
        const right = (x1 - X + margin) / W;
        out.push([
          flip ? 1 - right : left,
          (y0 - moved - sr.top - margin) / H,
          flip ? 1 - left : right,
          (y1 - moved - sr.top + margin) / H,
        ]);
      }
    }
    return out;
  });
}

function inkOf(el: HTMLElement, range: Range): [number, number, number, number] | null {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const parts = el.matches("h1, h2, p, a") ? [el] : [...el.querySelectorAll("h1, h2, p, a, dl")];
  for (const part of parts) {
    range.selectNodeContents(part);
    const c = range.getBoundingClientRect();
    if (!c.width) continue;
    x0 = Math.min(x0, c.left);
    y0 = Math.min(y0, c.top);
    x1 = Math.max(x1, c.right);
    y1 = Math.max(y1, c.bottom);
  }
  return x1 > x0 ? [x0, y0, x1, y1] : null;
}

export function measureRooms(ref: Element | null): Room[] {
  const r = ref?.getBoundingClientRect();
  const X = r?.left ?? 0;
  const W = r?.width || innerWidth;
  const H = innerHeight;
  const flip = mirrored();
  const top =
    (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) / H;
  const foot = document.querySelector("[data-marquee]")?.getBoundingClientRect().height ?? 0;
  const range = document.createRange();
  const box = (ink: [number, number, number, number], stepTop: number): Box => {
    const left = (ink[0] - X) / W;
    const right = (ink[2] - X) / W;
    return [
      flip ? 1 - right : left,
      (ink[1] - stepTop) / H,
      flip ? 1 - left : right,
      (ink[3] - stepTop) / H,
    ];
  };
  const cue = document.querySelector("[data-scroll-cue]")?.getBoundingClientRect();
  return storySteps().map((step, i) => {
    const st = step.getBoundingClientRect().top;
    const main = stepText(step);
    const ink = main ? inkOf(main, range) : null;
    const extras: Box[] = [];
    for (const el of step.querySelectorAll<HTMLElement>("[data-avoid]")) {
      if (el === main) continue;
      const e =
        inkOf(el, range) ??
        (() => {
          const b = el.getBoundingClientRect();
          return b.width
            ? ([b.left, b.top, b.right, b.bottom] as [number, number, number, number])
            : null;
        })();
      if (e) extras.push(box(e, st));
    }
    const css = main ? getComputedStyle(main) : null;
    const glass = css?.backdropFilter || css?.getPropertyValue("-webkit-backdrop-filter");
    const m = glass && glass !== "none" ? main?.getBoundingClientRect() : null;
    // Over a Decade's card sticks, so measure the room where the card is with its step at rest,
    // wherever the page is scrolled.
    let rest = 0;
    if (main && css?.position === "sticky") {
      const held = Number.parseFloat(css.top) || 0;
      const now = main.getBoundingClientRect().top - st;
      const stuck = Math.abs(now - (held - st)) < 0.5;
      rest = (stuck && st < 0 ? held : Math.max(now, held)) - now;
    }
    const down = (b: Box | null): Box | null =>
      b && rest ? [b[0], b[1] + rest / H, b[2], b[3] + rest / H] : b;
    const band = down(m?.width ? box([m.left, m.top, m.right, m.bottom], st) : null);
    const clear = i === 0 && cue?.width ? [box([cue.left, cue.top, cue.right, cue.bottom], 0)] : [];
    return {
      top,
      bottom: 1 - foot / H,
      text: down(ink ? box(ink, st) : null),
      extras,
      band,
      clear,
    };
  });
}
