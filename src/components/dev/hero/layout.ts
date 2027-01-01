import { measureFrame, placeStoryText } from "../../landing/StoryScene";
import { type Box, measureAvoid, measureRooms } from "../../landing/story/avoid";
import type { Frame } from "../../landing/story/picture";
import type { Room } from "../../landing/story/seat";
import { stepText, storySteps } from "../../landing/story/text-offset";
import { stopAt, WINDOWS, watchWindows } from "../../landing/story/windows";

export type Thing = {
  name: "header" | "ticker" | "text" | "heading" | "body" | "link" | "wordmark" | "cue";
  box: Box;
};

export type Layout = {
  W: number;
  H: number;
  box: Frame | null;
  rooms: Room[];
  avoid: Box[][];
  stop: number;
  things: Thing[];
};

export const LAYOUT_EVENT = "hero-frame-layout";

export type HeroFrameWindow = Window & {
  heroFrame?: {
    measure(): Layout | null;
    show(stop: number): void;
  };
};

let shown = 0;

const scroller = (): HTMLElement => document.getElementById("site-content") ?? document.body;

function measureThings(canvas: Element, stop: number): Thing[] {
  const c = canvas.getBoundingClientRect();
  const out: Thing[] = [];
  const add = (name: Thing["name"], r: DOMRect | undefined) => {
    if (!r?.width || !r.height) return;
    out.push({
      name,
      box: [
        (r.left - c.left) / c.width,
        (r.top - c.top) / c.height,
        (r.right - c.left) / c.width,
        (r.bottom - c.top) / c.height,
      ],
    });
  };
  const range = document.createRange();
  const ink = (el: Element) => {
    range.selectNodeContents(el);
    return range.getBoundingClientRect();
  };
  add("header", document.querySelector("[data-site-header]")?.getBoundingClientRect());
  add("ticker", document.querySelector("[data-marquee]")?.getBoundingClientRect());
  const step = storySteps()[stop];
  const text = step && stepText(step);
  if (step && text) {
    add("text", text.getBoundingClientRect());
    for (const el of text.querySelectorAll("h1, h2")) add("heading", ink(el));
    for (const el of text.querySelectorAll("p")) add("body", ink(el));
    for (const el of step.querySelectorAll("a")) {
      add(el.matches("[data-hero-logo]") ? "wordmark" : "link", el.getBoundingClientRect());
    }
  }
  const cue = document.querySelector("[data-scroll-cue]:not([data-gone])");
  add("cue", cue?.getBoundingClientRect());
  return out;
}

export function measureLayout(): Layout | null {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-statue-canvas]");
  const r = canvas?.getBoundingClientRect();
  if (!canvas || !r?.width || !r.height) return null;
  // Rooms are measured with the page at its top, where the landing's engine reads them as it
  // loads, so they match whichever stop is on show.
  const page = scroller();
  const at = page.scrollTop;
  page.scrollTop = 0;
  const rooms = measureRooms(canvas);
  const avoid = measureAvoid();
  page.scrollTop = at;
  return {
    W: r.width,
    H: r.height,
    box: measureFrame(canvas),
    rooms,
    avoid,
    stop: shown,
    things: measureThings(canvas, shown),
  };
}

export function watchLayout(): void {
  const steps = storySteps();
  const page = scroller();
  const canvas = document.querySelector("[data-statue-canvas]");
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const cue = document.querySelector<HTMLElement>("[data-scroll-cue]");
  const windows = watchWindows(WINDOWS, stopAt, page);
  // The bar turns solid at once, so a capture never catches it mid-transition.
  if (header) header.style.transition = "none";
  cue?.style.setProperty("transition", "none", "important");
  const say = () => window.dispatchEvent(new Event(LAYOUT_EVENT));
  const show = (next: number) => {
    shown = Math.max(0, Math.min(steps.length - 1, Math.round(next) || 0));
    page.scrollTop = windows?.starts()[shown] ?? 0;
    windows?.update();
    cue?.toggleAttribute("data-gone", shown > 0);
    say();
  };
  // Texts are placed with the page at its top, as the landing places them, then the stop is shown
  // again.
  const place = () => {
    page.scrollTop = 0;
    if (canvas) placeStoryText(canvas, steps);
    show(shown);
  };
  (window as HeroFrameWindow).heroFrame = { measure: measureLayout, show };
  const watch = new ResizeObserver(say);
  if (canvas) watch.observe(canvas);
  for (const step of steps) {
    const text = stepText(step);
    if (text) watch.observe(text);
  }
  place();
  void document.fonts?.ready.then(place);
  addEventListener("load", place);
  addEventListener("resize", place);
}
