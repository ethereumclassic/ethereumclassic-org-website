// This module imports nothing, so index.astro can inline watchWindows with stopAt and the knobs,
// and the words follow the scroll before the island has loaded.

export type Span = [share: number, least: number, most: number];

export type WindowKnobs = {
  first: Span;
  slot: Span;
  last: Span;
  back: number;
  drift: number;
  edge: number;
  dim: number;
  touch: { slot: Span; drift: number; dim: number; release: number };
};

export const WINDOWS: WindowKnobs = {
  first: [0.3, 200, 340],
  slot: [0.7, 360, 760],
  last: [0.5, 240, 520],
  back: 0.02,
  drift: 0.1,
  edge: 0.15,
  dim: 0.4,
  touch: { slot: [0.5, 300, 460], drift: 1, dim: 0.15, release: 0.2 },
};

export function spanPx(span: Span, H: number): number {
  return Math.max(span[1], Math.min(span[2], span[0] * H));
}

export function storyStarts(
  count: number,
  H: number,
  knobs: WindowKnobs,
  finger = false,
): { starts: number[]; end: number } {
  const starts: number[] = [];
  let y = 0;
  for (let i = 0; i < count; i++) {
    starts.push(y);
    y += spanPx(
      i === 0 ? knobs.first : i === count - 1 ? knobs.last : finger ? knobs.touch.slot : knobs.slot,
      H,
    );
  }
  return { starts, end: y };
}

/** A px of slack absorbs rounding, so a page scrolled to a stop's start counts as being at it. */
export function stopAt(starts: number[], y: number, back: number, current: number): number {
  let reached = 0;
  let kept = 0;
  starts.forEach((start, i) => {
    if (y + 1 >= start) reached = i;
    if (y + 1 >= start - back) kept = i;
  });
  return Math.min(Math.max(current, reached), kept);
}

export type StoryWindows = { starts(): number[]; rests(): number[]; update(): void };

/** Reads nothing from outside its own body but what it is handed, so the page can inline it. */
export function watchWindows(
  knobs: WindowKnobs,
  at: typeof stopAt,
  scroller?: HTMLElement | null,
  finger?: boolean,
): StoryWindows | null {
  const root = document.documentElement;
  const section = document.querySelector<HTMLElement>("[data-story-section]");
  const steps = [...document.querySelectorAll<HTMLElement>("[data-story-step]")];
  const track = steps[0]?.parentElement;
  if (!section || !track) return null;
  const header = document.querySelector("[data-site-header]");
  const px = (span: [number, number, number], H: number) =>
    Math.max(span[1], Math.min(span[2], span[0] * H));
  const scrolled = () => (scroller ? scroller.scrollTop : window.scrollY);
  let starts: number[] = [];
  let back = 0;
  let end = 0;
  let stop = -1;
  const touch =
    finger ??
    (!scroller &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  let restAt: number[] = [];
  const marks: HTMLElement[] = [];
  let held = false;
  const drift = (y: number) => {
    const from = starts[stop] ?? 0;
    const length = (starts[stop + 1] ?? end) - from;
    if (!(length > 0)) return;
    const t = Math.max(0, Math.min(1, (y - from) / length));
    const last = stop === steps.length - 1;
    if (touch && last) {
      const own = (steps[stop] as HTMLElement).style;
      own.setProperty("--story-drift", `${Math.round(-t * knobs.drift * length * 10) / 10}px`);
      own.setProperty("--story-glow", "1");
      return;
    }
    if (touch) {
      const rest = restAt[stop] ?? from;
      const off = Math.max(from, Math.min(from + length, y)) - rest;
      const reach = off < 0 ? rest - from : from + length - rest;
      const near = reach > 0 ? 1 - Math.abs(off) / reach : 1;
      const own = (steps[stop] as HTMLElement).style;
      own.setProperty("--story-drift", `${Math.round(-off * knobs.touch.drift * 10) / 10}px`);
      own.setProperty(
        "--story-glow",
        String(Math.round((knobs.touch.dim + (1 - knobs.touch.dim) * near) * 100) / 100),
      );
      return;
    }
    const travel = knobs.drift * length;
    const glow = (share: number) => Math.min(1, knobs.dim + ((1 - knobs.dim) * share) / knobs.edge);
    const rests = stop === 0 || stop === steps.length - 1;
    const style = (steps[stop] as HTMLElement).style;
    style.setProperty(
      "--story-drift",
      `${Math.round((rests ? -t : 0.5 - t) * travel * 10) / 10}px`,
    );
    style.setProperty(
      "--story-glow",
      String(
        Math.round(
          Math.min(stop === 0 ? 1 : glow(t), stop === steps.length - 1 ? 1 : glow(1 - t)) * 100,
        ) / 100,
      ),
    );
  };
  const update = () => {
    const y = scrolled();
    if (touch) {
      root.toggleAttribute(
        "data-story-snap",
        held && y <= (restAt.at(-1) ?? 0) + knobs.touch.release * window.innerHeight,
      );
    }
    const now = at(starts, y, back, Math.max(0, stop));
    if (now === stop) return drift(y);
    if (stop >= 0) root.dataset.storyWay = now > stop ? "down" : "up";
    stop = now;
    steps.forEach((step, i) => {
      step.toggleAttribute("data-shown", i === stop);
    });
    section.dataset.storyStop = String(stop);
    header?.toggleAttribute("data-clear", stop === 0);
    drift(y);
  };
  const measure = () => {
    const H = (steps[0] as HTMLElement).offsetHeight || window.innerHeight;
    track.style.setProperty("--story-first", `${px(knobs.first, H)}px`);
    track.style.setProperty("--story-slot", `${px(touch ? knobs.touch.slot : knobs.slot, H)}px`);
    track.style.setProperty("--story-last", `${px(knobs.last, H)}px`);
    back = knobs.back * H;
    // Read from where each step lies in the layout, not where it is held now.
    let y =
      track.getBoundingClientRect().top - (scroller?.getBoundingClientRect().top ?? 0) + scrolled();
    starts = steps.map((step) => {
      const top = y;
      y += step.offsetHeight + (Number.parseFloat(getComputedStyle(step).marginBottom) || 0);
      return top;
    });
    end = y;
    section.dataset.storyStarts = starts.map((v) => Math.round(v * 10) / 10).join(" ");
    if (touch) {
      restAt = starts.map((start, i) =>
        i === 0 || i === starts.length - 1 ? start : (start + (starts[i + 1] as number)) / 2,
      );
      // The page's scroll padding is added, since a snap stops that far short.
      const pad = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      restAt.forEach((rest, i) => {
        let mark = marks[i];
        if (!mark) {
          mark = document.createElement("div");
          mark.setAttribute("data-story-rest", "");
          mark.setAttribute("aria-hidden", "true");
          track.append(mark);
          marks[i] = mark;
        }
        mark.style.top = `${Math.round(rest - (starts[0] as number) + pad)}px`;
      });
    }
    update();
  };
  root.dataset.story = "held";
  if (touch) root.toggleAttribute("data-story-touch", true);
  measure();
  (scroller ?? window).addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", measure);
  if (touch) {
    const hold = (on: boolean) => {
      held = on;
      update();
    };
    window.addEventListener("touchstart", () => hold(true), { passive: true });
    window.addEventListener("keydown", () => hold(false));
    // Capture before the link's own handler, which may start the scroll.
    window.addEventListener(
      "click",
      (event) => {
        if ((event.target as Element).closest("a")) hold(false);
      },
      true,
    );
  }
  steps.forEach((step, i) => {
    step.addEventListener("focusin", () => {
      if (i === stop) return;
      const top = starts[i] ?? 0;
      if (scroller) scroller.scrollTop = top;
      else window.scrollTo({ top, behavior: "instant" });
    });
  });
  return { starts: () => starts.slice(), rests: () => restAt.slice(), update };
}
