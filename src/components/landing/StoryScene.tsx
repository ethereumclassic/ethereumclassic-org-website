import { useEffect, useRef, useState } from "react";
import { measureAvoid, measureRooms, mirrored } from "./story/avoid";
import type { Engine } from "./story/engine";
import { themeNow } from "./story/look";
import { highlightBands, highlightToken, treatmentOf } from "./story/parts";
import { COLS, type Frame, ROWS, WINDOW } from "./story/picture";
import { sceneOrStill } from "./story/scene-or-still";
import { ruleFor, seat } from "./story/seat";
import { setTextPlace, stepStarts, stepText, storySteps } from "./story/text-offset";
import { gestureOf } from "./story/turn";
import type { Pose } from "./story/tweaks";

export interface StorySceneProps {
  model: string;
  label: string;
}

export type StoryWindow = Window & {
  __story?: { active(): number; pose(): Pose; goal(stop: number): Pose };
};

/**
 * The page's script (story/windows.ts) added its listener before this island's, so the stop is
 * already updated when a scroll or resize is heard here.
 */
function activeStop(): number {
  const kept = document.querySelector<HTMLElement>("[data-story-section]")?.dataset.storyStop;
  return Number(kept) || 0;
}

/**
 * A right-to-left page shows the statue frame mirrored (story.css), so the box is mirrored
 * back into canvas coordinates.
 */
export function measureFrame(canvas: HTMLCanvasElement, placed = false): Frame | null {
  const stage = canvas.closest("[data-story-stage]");
  const box = stage?.querySelector(placed ? ".statue-placeholder" : "[data-statue-box]");
  if (!box) return null;
  const b = box.getBoundingClientRect();
  const c = canvas.getBoundingClientRect();
  const x = mirrored() ? c.right - b.right : b.left - c.left;
  return { x, y: b.top - c.top, w: b.width, h: b.height };
}

const STILL_BOUNDS = (() => {
  const span = WINDOW.v1 - WINDOW.v0;
  const width = (span * COLS) / ROWS;
  return [
    (-0.2377 - WINDOW.u0) / width,
    (WINDOW.v1 - 0.2182) / span,
    (0.1459 - WINDOW.u0) / width,
    (WINDOW.v1 - -0.5329) / span,
  ] as const;
})();

function seatStill(stage: Element | null, step: number): void {
  const frame = stage?.querySelector("[data-statue-frame]");
  const box = stage?.querySelector<HTMLElement>("[data-statue-box]");
  const img = box?.querySelector<HTMLElement>(".statue-still");
  if (!frame || !box || !img) return;
  if (step === 0) {
    img.style.transform = "";
    return;
  }
  const f = frame.getBoundingClientRect();
  const b = box.getBoundingClientRect();
  const room = measureRooms(frame)[step];
  if (!room || !f.width || !b.width) return;
  const bx = mirrored() ? f.right - b.right : b.left - f.left;
  const by = b.top - f.top;
  const H = innerHeight;
  const [u0, v0, u1, v1] = STILL_BOUNDS;
  const her: [number, number, number, number] = [
    (bx + u0 * b.width) / f.width,
    (by + v0 * b.height) / H,
    (bx + u1 * b.width) / f.width,
    (by + v1 * b.height) / H,
  ];
  const at = seat(ruleFor(0), her, null, room);
  if (!at) {
    img.style.transform = "";
    return;
  }
  const cx = ((u0 + u1) / 2) * b.width;
  const cy = ((v0 + v1) / 2) * b.height;
  const tx = at.x * f.width - bx - at.k * cx;
  const ty = at.y * H - by - at.k * cy;
  img.style.transformOrigin = "0 0";
  img.style.transform = `translate(${tx}px, ${ty}px) scale(${at.k})`;
}

export function placeStoryText(canvas: Element, steps: HTMLElement[]): void {
  const { height } = canvas.getBoundingClientRect();
  if (!height) return;
  const head = document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0;
  const foot = document.querySelector("[data-marquee]")?.getBoundingClientRect().height ?? 0;
  const band = matchMedia("(max-width: 759px), (max-aspect-ratio: 4 / 3)").matches;
  for (const step of steps.slice(1)) {
    const text = stepText(step);
    if (!text) continue;
    setTextPlace(text, 0);
    const t = text.getBoundingClientRect();
    const clear = band && step === steps.at(-1) ? Math.max(32, height * 0.12) : 32;
    const top = Math.max(
      head + 8,
      Math.min(height * 0.75 - t.height / 2, height - foot - clear - t.height),
    );
    setTextPlace(text, Math.round(top - (t.top - step.getBoundingClientRect().top)));
  }
}

export function StoryScene({ model, label }: StorySceneProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const stage = el.closest("[data-story-stage]");
    const steps = storySteps();
    let active = activeStop();
    const syncStillTheme = () => {
      const light = themeNow() === "light";
      for (const source of document.querySelectorAll<HTMLSourceElement>("[data-still-light]")) {
        source.media = light ? (source.dataset.stillLight ?? "all") : "not all";
      }
    };
    const fallBack = () => {
      syncStillTheme();
      stage?.setAttribute("data-still", "");
      still = true;
      seatStill(stage, active);
    };
    let still = false;
    let stillStep = -1;
    const reseatStill = (force = false) => {
      if (!still || (!force && stillStep === active)) return;
      stillStep = active;
      seatStill(stage, active);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = [...document.querySelectorAll("[data-story-section]")];
    let engine: Engine | null = null;
    let dead = false;

    const treatment = treatmentOf(location.search);
    const onScroll = () => {
      active = activeStop();
      engine?.setProgress(active);
      if (treatment && engine) {
        const starts = stepStarts();
        const tops = starts.map((start, i) => {
          const slot = (starts[i + 1] ?? start + innerHeight) - start;
          return (start - scrollY) / Math.max(1, slot);
        });
        engine.setHighlight(highlightBands(tops, treatment, reduced, active));
      }
      reseatStill();
    };

    const placeText = () => placeStoryText(el, steps);
    placeText();

    const tuneAsked = new URLSearchParams(location.search).has("tune");
    let tuneOn = false;
    try {
      if (tuneAsked) localStorage.setItem("etc-statue-tune", "1");
      tuneOn = localStorage.getItem("etc-statue-tune") === "1";
    } catch {
      tuneOn = tuneAsked;
    }
    let stopTune: (() => void) | null = null;
    const toggleTune = () => {
      if (stopTune) {
        stopTune();
        return;
      }
      void import("./story/tune").then(({ startTune }) => {
        if (!engine || dead || stopTune) return;
        stopTune = startTune(engine, () => {
          stopTune = null;
          placeText();
          onScroll();
        });
      });
    };
    const onTuneKey = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyT") {
        e.preventDefault();
        toggleTune();
      }
    };
    if (tuneOn) addEventListener("keydown", onTuneKey);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      engine?.setRunning(visible.size > 0);
    });
    for (const section of sections) io.observe(section);

    let press: { id: number; x: number; y: number; turning: boolean } | null = null;
    let hover = 0;
    const onHer = (e: PointerEvent) => {
      const b = stopTune ? null : engine?.bounds();
      if (!b) return false;
      const c = el.getBoundingClientRect();
      const x = mirrored() ? c.right - e.clientX : e.clientX - c.left;
      const y = e.clientY - c.top;
      return x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
    };
    const letGo = () => {
      if (press && el.hasPointerCapture(press.id)) el.releasePointerCapture(press.id);
      press = null;
      el.style.cursor = "";
    };
    const onDown = (e: PointerEvent) => {
      if (press || !e.isPrimary || e.button !== 0 || !onHer(e)) return;
      press = { id: e.pointerId, x: e.clientX, y: e.clientY, turning: false };
      if (e.pointerType === "mouse") e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (!press) {
        if (e.pointerType !== "mouse" || e.timeStamp - hover < 100) return;
        hover = e.timeStamp;
        el.style.cursor = onHer(e) ? "grab" : "";
        return;
      }
      if (e.pointerId !== press.id) return;
      const dx = e.clientX - press.x;
      const dy = e.clientY - press.y;
      if (!press.turning) {
        const gesture = gestureOf(dx, dy, e.pointerType !== "mouse");
        if (gesture === "scroll") letGo();
        if (gesture !== "turn") return;
        press.turning = true;
        el.setPointerCapture(press.id);
        el.style.cursor = "grabbing";
      }
      press.x = e.clientX;
      press.y = e.clientY;
      engine?.turnBy(mirrored() ? -dx : dx, dy);
    };
    const onUp = (e: PointerEvent) => {
      if (press && e.pointerId === press.id) letGo();
    };
    const onPageScroll = () => {
      letGo();
      engine?.turnHome();
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    addEventListener("scroll", onPageScroll, { passive: true });

    const onTheme = () => {
      if (still) syncStillTheme();
      else engine?.setTheme(themeNow());
    };
    const themeWatch = new MutationObserver(onTheme);
    themeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let started = false;
    const start = () => {
      if (started || dead) return;
      started = true;
      stopWaiting();
      import("./story/engine")
        .then(({ createEngine }) =>
          createEngine(el, {
            model,
            reduced,
            theme: themeNow(),
            avoid: measureAvoid,
            rooms: () => measureRooms(el),
            place: placeText,
            frame: () => measureFrame(el),
            picture: () => measureFrame(el, true),
            frameElement: stage?.querySelector("[data-statue-box]"),
            progress: activeStop(),
            ...(treatment ? { highlight: highlightToken(location.search) } : {}),
          }),
        )
        .then((created) => {
          if (dead) {
            created.dispose();
            return;
          }
          engine = created;
          // Dev only: tells the timing scripts where the story is.
          if (import.meta.env.DEV) {
            (window as StoryWindow).__story = {
              active: () => active,
              pose: () => created.tune().pose(),
              goal: (stop) => created.tune().computed(stop),
            };
          }
          engine.setRunning(visible.size > 0 || sections.length === 0);
          onScroll();
          setReady(true);
          void document.fonts?.ready.then(() => engine?.reframe());
          if (tuneAsked) toggleTune();
        })
        .catch(() => {
          if (!dead) fallBack();
        });
    };
    const firstInput = ["scroll", "pointerdown", "keydown", "touchstart", "wheel"];
    let idle = 0;
    const whenIdle = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(start, { timeout: 2000 })
        : window.setTimeout(start, 200);
    };
    const stopWaiting = () => {
      removeEventListener("load", whenIdle);
      for (const type of firstInput) removeEventListener(type, start);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
    if (!sceneOrStill()) fallBack();
    else {
      for (const type of firstInput) addEventListener(type, start, { passive: true, once: true });
      if (document.readyState === "complete") whenIdle();
      else addEventListener("load", whenIdle, { once: true });
    }

    let refit = 0;
    const texts = new ResizeObserver(() => {
      cancelAnimationFrame(refit);
      refit = requestAnimationFrame(() => {
        if (!engine) placeText();
        engine?.reframe();
        reseatStill(true);
      });
    });
    for (const step of steps) {
      const text = stepText(step);
      if (text) texts.observe(text);
    }
    const onResize = () => reseatStill(true);

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("resize", onScroll);
    addEventListener("resize", placeText);
    return () => {
      dead = true;
      stopWaiting();
      stopTune?.();
      if (tuneOn) removeEventListener("keydown", onTuneKey);
      removeEventListener("scroll", onScroll);
      removeEventListener("scroll", onPageScroll);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      removeEventListener("resize", onResize);
      texts.disconnect();
      cancelAnimationFrame(refit);
      removeEventListener("resize", onScroll);
      removeEventListener("resize", placeText);
      io.disconnect();
      themeWatch.disconnect();
      engine?.dispose();
    };
  }, [model]);

  return (
    <canvas
      ref={canvas}
      className="statue-canvas touch-pan-y touch-pinch-zoom"
      data-statue-canvas=""
      data-ready={ready ? "" : undefined}
      role="img"
      aria-label={label}
    />
  );
}
