import type { Engine } from "./engine";
import { setTextOffset, stepStarts, stepText, storySteps, textOffset } from "./text-offset";
import type { Pose } from "./tweaks";

const STORE = "etc-statue-poses";

export type SavedPose = Pose & {
  viewport: {
    cssWidth: number;
    cssHeight: number;
    deviceWidth: number;
    deviceHeight: number;
    dpr: number;
    aspect: number;
    canvasWidth: number;
    canvasHeight: number;
    breakpoint: string;
  };
  text?: { top: number; bottom: number; offsetPx: number };
  base?: Pose;
  userAgent: string;
  theme: string;
  locale: string;
  date: string;
};

const round = (n: number, places: number) => Number(n.toFixed(places));

function breakpoint(width: number): string {
  if (width < 760) return "phone";
  if (width < 1200) return "tablet";
  if (width < 1920) return "desktop";
  return "xl";
}

function rounded(p: Pose): Pose {
  return {
    stop: p.stop,
    aspect: round(p.aspect, 4),
    cam: {
      t: p.cam.t.map((n) => round(n, 4)) as Pose["cam"]["t"],
      d: round(p.cam.d, 4),
      yaw: round(p.cam.yaw, 4),
      pitch: round(p.cam.pitch, 4),
      spin: round(p.cam.spin, 4),
      roll: round(p.cam.roll, 4),
    },
    lens: { cx: round(p.lens.cx, 5), cy: round(p.lens.cy, 5), sy: round(p.lens.sy, 5) },
  };
}

function loadSaved(): SavedPose[] {
  try {
    const list = JSON.parse(localStorage.getItem(STORE) ?? "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

const css = `
.tune-catch { position: fixed; inset: 0; z-index: 90; cursor: grab; touch-action: none; }
.tune-catch:active { cursor: grabbing; }
.tune-panel { position: fixed; left: 12px; top: 84px; z-index: 91; width: 300px; max-width: calc(100vw - 24px);
  padding: 10px 12px; font: 11px/1.45 ui-monospace, monospace; color: #e8f5ee; background: rgba(8, 12, 10, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 6px; }
.tune-panel pre { margin: 0 0 8px; padding: 0; border: 0; background: none; color: inherit; white-space: pre-wrap; font: inherit; }
.tune-panel button { font: inherit; color: inherit; background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 4px; padding: 3px 8px; margin: 0 4px 4px 0; cursor: pointer; }
.tune-panel button:hover { background: rgba(255, 255, 255, 0.18); }
`;

export function startTune(engine: Engine, onStop: () => void): () => void {
  const handle = engine.tune();
  const scripted = window as unknown as {
    __tuneBase?: (stop: number) => Pose;
    __tune?: typeof handle;
  };
  scripted.__tuneBase = (stop) => handle.base(stop);
  scripted.__tune = handle;
  let pose: Pose = handle.pose();
  handle.hold(pose);

  const style = document.createElement("style");
  style.textContent = css;
  const catcher = document.createElement("div");
  catcher.className = "tune-catch";
  catcher.setAttribute("aria-hidden", "true");
  const panel = document.createElement("div");
  panel.className = "tune-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Statue framing");
  const readout = document.createElement("pre");
  const status = document.createElement("div");
  panel.append(readout);
  const button = (label: string, act: () => void) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", act);
    panel.append(b);
  };
  document.head.append(style);
  document.body.append(catcher, panel);

  const edits = new Map<number, Pose>();
  const poseFor = (stop: number): Pose => {
    const edited = edits.get(stop);
    if (edited) return edited;
    const computed = handle.computed(stop);
    const saved = loadSaved()
      .filter((s) => s.stop === stop && Math.abs(Math.log(s.aspect / computed.aspect)) < 0.01)
      .at(-1);
    return saved ? { ...computed, cam: saved.cam, lens: saved.lens } : computed;
  };
  const textOf = (stop: number): HTMLElement | undefined => {
    const step = storySteps()[stop];
    if (!step) return undefined;
    return stepText(step) ?? step;
  };
  const offsets = new Map<number, number>();
  const offsetFor = (stop: number) => {
    const edited = offsets.get(stop);
    if (edited !== undefined) return edited;
    const aspect = innerWidth / innerHeight;
    const saved = loadSaved()
      .filter(
        (s) => s.stop === stop && s.text && Math.abs(Math.log(s.viewport.aspect / aspect)) < 0.01,
      )
      .at(-1);
    if (saved?.text) return saved.text.offsetPx;
    return textOffset(textOf(stop));
  };
  const placeText = (stop: number, px: number) => {
    offsets.set(stop, px);
    const el = textOf(stop);
    if (el) setTextOffset(el, px);
  };
  const textBox = () => textOf(pose.stop)?.getBoundingClientRect();

  const set = (next: Pose) => {
    pose = next;
    edits.set(pose.stop, pose);
    handle.hold(pose);
  };
  const say = (text: string) => {
    status.textContent = text;
  };

  button("Save", () => {
    const view = handle.view();
    const saved = loadSaved();
    const entry: SavedPose = {
      ...rounded(pose),
      viewport: {
        cssWidth: innerWidth,
        cssHeight: innerHeight,
        deviceWidth: Math.round(innerWidth * devicePixelRatio),
        deviceHeight: Math.round(innerHeight * devicePixelRatio),
        dpr: devicePixelRatio,
        aspect: round(innerWidth / innerHeight, 4),
        canvasWidth: view.bufferW,
        canvasHeight: view.bufferH,
        breakpoint: breakpoint(innerWidth),
      },
      userAgent: navigator.userAgent,
      theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
      locale: document.documentElement.lang,
      date: new Date().toISOString(),
    };
    entry.base = rounded(handle.base(pose.stop));
    const box = textBox();
    if (box) {
      entry.text = {
        top: round(box.top / innerHeight, 4),
        bottom: round(box.bottom / innerHeight, 4),
        offsetPx: Math.round(offsetFor(pose.stop)),
      };
    }
    const kept = saved.filter(
      (s) => !(s.stop === entry.stop && Math.abs(Math.log(s.aspect / entry.aspect)) < 0.01),
    );
    localStorage.setItem(STORE, JSON.stringify([...kept, entry]));
    say(`saved stop ${entry.stop} at ${innerWidth} by ${innerHeight}, ${kept.length + 1} in all`);
  });
  button("Copy", () => {
    const json = JSON.stringify(
      { format: "etc-statue-poses/1", apply: "pnpm landing:poses <file>", poses: loadSaved() },
      null,
      2,
    );
    navigator.clipboard.writeText(json).then(
      () => say(`copied ${loadSaved().length} poses`),
      () => {
        console.log(json);
        say("the clipboard refused, the JSON is in the console");
      },
    );
  });
  button("Clear", () => {
    localStorage.removeItem(STORE);
    say("cleared the saved poses");
  });
  button("Reset", () => set(handle.computed(pose.stop)));
  button("Close", () => stop());
  panel.append(status);

  let drag: { x: number; y: number; pan: boolean; text: boolean } | null = null;
  const onText = (e: PointerEvent) => {
    const box = textBox();
    return Boolean(
      box &&
        e.clientX >= box.left &&
        e.clientX <= box.right &&
        e.clientY >= box.top &&
        e.clientY <= box.bottom,
    );
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.button !== 1) return;
    e.preventDefault();
    catcher.setPointerCapture(e.pointerId);
    const text = e.button === 0 && !e.shiftKey && onText(e);
    drag = { x: e.clientX, y: e.clientY, pan: e.button === 1 || e.shiftKey, text };
  };
  const onMove = (e: PointerEvent) => {
    if (!drag) {
      catcher.style.cursor = onText(e) ? "ns-resize" : "";
      return;
    }
    if (drag.text) {
      placeText(pose.stop, offsetFor(pose.stop) + (e.clientY - drag.y));
      drag.y = e.clientY;
      return;
    }
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    const c = pose.cam;
    if (drag.pan) {
      const cr = Math.cos(c.roll);
      const sr = Math.sin(c.roll);
      const rx = dx * cr + dy * sr;
      const ry = -dx * sr + dy * cr;
      const perPx = (2 * c.d * pose.lens.sy) / handle.view().H;
      const right = [Math.cos(c.yaw), 0, -Math.sin(c.yaw)];
      const up = [
        -Math.sin(c.yaw) * Math.sin(c.pitch),
        Math.cos(c.pitch),
        -Math.cos(c.yaw) * Math.sin(c.pitch),
      ];
      const t = c.t.map(
        (v, k) => v - (right[k] as number) * rx * perPx + (up[k] as number) * ry * perPx,
      ) as Pose["cam"]["t"];
      set({ ...pose, cam: { ...c, t } });
    } else {
      const pitch = Math.max(-1.4, Math.min(1.4, c.pitch + dy * 0.005));
      set({ ...pose, cam: { ...c, yaw: c.yaw - dx * 0.005, pitch } });
    }
  };
  const onUp = () => {
    drag = null;
  };
  const dolly = (factor: number) =>
    set({ ...pose, cam: { ...pose.cam, d: Math.max(0.1, pose.cam.d * factor) } });
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY || e.deltaX;
    dolly(Math.exp(delta * (e.shiftKey ? 0.0003 : 0.0015)));
  };
  const onAux = (e: MouseEvent) => e.preventDefault();

  const onKey = (e: KeyboardEvent) => {
    const typing = (e.target as Element | null)?.closest?.("input, textarea, [contenteditable]");
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    const step = e.shiftKey ? 10 : 1;
    const go = (stop: number) => {
      handle.go(stop);
      pose = poseFor(handle.stop());
      handle.hold(pose);
      const top = stepStarts()[pose.stop];
      if (top !== undefined) scrollTo({ top, behavior: "instant" });
      placeText(pose.stop, offsetFor(pose.stop));
    };
    const roll = (by: number) => set({ ...pose, cam: { ...pose.cam, roll: pose.cam.roll + by } });
    const zoom = (by: number) => set({ ...pose, lens: { ...pose.lens, sy: pose.lens.sy * by } });
    const act = (): (() => void) | null => {
      switch (e.key) {
        case "ArrowLeft":
          return () => roll(0.005 * step);
        case "ArrowRight":
          return () => roll(-0.005 * step);
        case "ArrowUp":
          return () => dolly(0.99 ** step);
        case "ArrowDown":
          return () => dolly(1.01 ** step);
        case "[":
          return () => go(pose.stop - 1);
        case "]":
          return () => go(pose.stop + 1);
        case "+":
        case "=":
          return () => zoom(0.98);
        case "-":
          return () => zoom(1 / 0.98);
        case ",":
          return () => dolly(0.998);
        case ".":
          return () => dolly(1 / 0.998);
        case ";":
          return () => zoom(0.996);
        case "'":
          return () => zoom(1 / 0.996);
        case "0":
          return () => set(handle.computed(pose.stop));
        case "h":
          return () => {
            panel.hidden = !panel.hidden;
          };
        default:
          return null;
      }
    };
    const run = act();
    if (!run) return;
    e.preventDefault();
    e.stopPropagation();
    run();
  };

  catcher.addEventListener("pointerdown", onDown);
  catcher.addEventListener("pointermove", onMove);
  catcher.addEventListener("pointerup", onUp);
  catcher.addEventListener("pointercancel", onUp);
  catcher.addEventListener("wheel", onWheel, { passive: false });
  catcher.addEventListener("auxclick", onAux);
  addEventListener("keydown", onKey, true);

  const fmt = (v: number[], places = 3) => v.map((n) => n.toFixed(places)).join(", ");
  const textLine = () => {
    const box = textBox();
    if (!box) return "none";
    const offset = Math.round(offsetFor(pose.stop));
    return `top ${(box.top / innerHeight).toFixed(3)}, offset ${offset} px`;
  };
  let raf = 0;
  const draw = () => {
    raf = requestAnimationFrame(draw);
    const view = handle.view();
    const c = pose.cam;
    const fov = (2 * Math.atan(pose.lens.sy) * 180) / Math.PI;
    const zoom = Math.tan((28 * Math.PI) / 360) / pose.lens.sy;
    readout.textContent = [
      `stop        ${pose.stop}`,
      `position    ${fmt(view.position)}`,
      `target      ${fmt(c.t)}`,
      `up          ${fmt(view.up)}`,
      `yaw pitch   ${c.yaw.toFixed(3)}, ${c.pitch.toFixed(3)}`,
      `roll spin   ${c.roll.toFixed(3)}, ${c.spin.toFixed(3)}`,
      `distance    ${c.d.toFixed(3)}`,
      `fov zoom    ${fov.toFixed(2)} deg, ${zoom.toFixed(3)}x`,
      `lens centre ${fmt([pose.lens.cx, pose.lens.cy], 4)}`,
      `viewport    ${innerWidth} x ${innerHeight} css, ${(innerWidth / innerHeight).toFixed(3)}`,
      `dpr         ${devicePixelRatio}`,
      `canvas      ${view.bufferW} x ${view.bufferH} px (${Math.round(view.W)} x ${Math.round(view.H)} css)`,
      `breakpoint  ${breakpoint(innerWidth)}`,
      `text        ${textLine()}`,
      `saved       ${loadSaved().length}`,
    ].join("\n");
  };
  draw();

  let stopped = false;
  function stop() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    removeEventListener("keydown", onKey, true);
    catcher.remove();
    panel.remove();
    style.remove();
    for (const stopIndex of offsets.keys()) {
      const el = textOf(stopIndex);
      if (el) setTextOffset(el, 0);
    }
    handle.hold(null);
    onStop();
  }
  return stop;
}
