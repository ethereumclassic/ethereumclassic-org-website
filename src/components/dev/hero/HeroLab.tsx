import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type Theme, themeNow } from "../../landing/story/look";
import { MinusIcon, PlusIcon } from "../../ui/Icons";
import { Button, cx, FoldSummary, focusWithinRing, IconButton, Notice } from "../../ui/primitives";
import { label, slider } from "../controls";
import { readLabAsked } from "./address";
import {
  copyText,
  everyText,
  type HeroEntry,
  lensText,
  type Rotation,
  type SceneLines,
} from "./copy";
import { type HeroFrameWindow, LAYOUT_EVENT, type Layout } from "./layout";
import { type HeroCam, type Place, slide, zoom } from "./pose";
import { createHeroRenderer, type HeroRenderer } from "./renderer";
import { ScreenPicker } from "./ScreenPicker";
import { Sweep } from "./Sweep";
import {
  changed,
  readPositions,
  readSaved,
  type Saved,
  type SceneState,
  STORE,
  sceneOf,
  type Turn,
  withPositions,
  withScene,
} from "./saved";
import { type ScreenSize, SIZES, sizeId } from "./sizes";
import { StoryTiming } from "./Timing";
import { type Measure, measureOf, sharedCam, type View, viewOf } from "./view";

const SHEET = { tall: 360, widest: 1.9 };
const STAGE = { share: 0.64, least: 360 };
const CAPTION = { sheet: 184, one: 352 };
const STEP = 1.04;
const TURN = { yaw: 180, pitch: 88, step: 0.5, near: 0.3, far: 12 };
const DEGREES = 180 / Math.PI;

type Cell = { key: string; stop: number; size: ScreenSize };

const turned = (state: SceneState, turn: Turn): SceneState => ({
  ...state,
  turn: { ...state.turn, ...turn },
});

const rotationOf = (shared: HeroCam | null): Rotation =>
  shared ? { kind: "same", yaw: shared.yaw, pitch: shared.pitch, d: shared.d } : { kind: "own" };

async function toClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  // A page served over plain http from another machine has no clipboard API.
  const area = document.createElement("textarea");
  area.value = text;
  area.readOnly = true;
  area.className = "fixed opacity-0";
  document.body.append(area);
  area.select();
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {}
  area.remove();
  return done;
}

interface FrameProps {
  frameKey: string;
  stop: number;
  size: ScreenSize;
  src: string;
  scale: number;
  title: string;
  name: string;
  note: string;
  bare: boolean;
  view: View | undefined;
  theme: Theme;
  renderer: HeroRenderer | null;
  onLayout: (key: string, layout: Layout) => void;
  onPlace: (stop: number, id: string, place: Place | null) => void;
  onCopy: (key: string) => void;
}

const Frame = memo(function Frame({
  frameKey,
  stop,
  size,
  src,
  scale,
  title,
  name,
  note,
  bare,
  view,
  theme,
  renderer,
  onLayout,
  onPlace,
  onCopy,
}: FrameProps) {
  const id = sizeId(size);
  const figure = useRef<HTMLElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const catcher = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(0);
  const now = useRef({ frameKey, id });
  now.current = { frameKey, id };

  const onLoad = useCallback(() => {
    const win = iframe.current?.contentWindow as HeroFrameWindow | null | undefined;
    if (!win) return;
    const read = () => {
      const layout = win.heroFrame?.measure();
      if (!layout) return;
      // Skip a layout measured before the frame took its new size.
      const measured = sizeId({ w: Math.round(layout.W), h: Math.round(layout.H) });
      if (measured === now.current.id) onLayout(now.current.frameKey, layout);
    };
    win.addEventListener(LAYOUT_EVENT, read);
    read();
    setLoaded((n) => n + 1);
  }, [onLayout]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `loaded` stands for the frame's document
  useEffect(() => {
    const win = iframe.current?.contentWindow as HeroFrameWindow | null | undefined;
    win?.heroFrame?.show(stop);
  }, [stop, loaded]);

  const pose = view?.pose;
  const W = view?.layout.W ?? 0;
  const H = view?.layout.H ?? 0;
  const drawn = pose ? JSON.stringify([pose.cam, pose.lens, W, H, theme]) : "";
  const latest = useRef(pose);
  latest.current = pose;
  // biome-ignore lint/correctness/useExhaustiveDependencies: `drawn` stands for the pose and `loaded` for the frame's document
  useEffect(() => {
    const page = iframe.current?.contentDocument;
    const canvas = page?.querySelector<HTMLCanvasElement>("canvas[data-statue-canvas]");
    if (!page || !canvas || !renderer || !latest.current) return;
    page.documentElement.dataset.theme = theme;
    const frame = requestAnimationFrame(() => {
      if (!latest.current) return;
      renderer.draw(latest.current, W, H, theme, canvas);
      if (figure.current) figure.current.dataset.heroDrawn = drawn;
    });
    return () => cancelAnimationFrame(frame);
  }, [drawn, theme, renderer, loaded, W, H]);

  // Her place as of the last input, kept in a ref because inputs can come faster than renders.
  const place = useRef<Place | null>(null);
  place.current = view?.place ?? null;
  const change = useCallback(
    (to: (p: Place) => Place) => {
      if (!place.current) return;
      place.current = to(place.current);
      onPlace(stop, id, place.current);
    },
    [stop, id, onPlace],
  );

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const was = pointers.current.get(e.pointerId);
    if (!was) return;
    const now = { x: e.clientX, y: e.clientY };
    pointers.current.set(e.pointerId, now);
    const r = e.currentTarget.getBoundingClientRect();
    const other = [...pointers.current].find(([key]) => key !== e.pointerId)?.[1];
    if (!other) {
      change((p) => slide(p, (now.x - was.x) / r.width, (now.y - was.y) / r.height));
      return;
    }
    const mid = (a: { x: number; y: number }) => ({
      x: ((a.x + other.x) / 2 - r.left) / r.width,
      y: ((a.y + other.y) / 2 - r.top) / r.height,
    });
    const apart = (a: { x: number; y: number }) => Math.hypot(a.x - other.x, a.y - other.y) || 1;
    const from = mid(was);
    const to = mid(now);
    change((p) => slide(zoom(p, apart(now) / apart(was), from), to.x - from.x, to.y - from.y));
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
  };

  useEffect(() => {
    const el = catcher.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && document.activeElement !== el) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const at = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
      change((p) => zoom(p, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), at));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [change]);

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const px = e.shiftKey ? 10 : 1;
    const by: Record<string, [number, number] | number | null> = {
      ArrowLeft: [-px / size.w, 0],
      ArrowRight: [px / size.w, 0],
      ArrowUp: [0, -px / size.h],
      ArrowDown: [0, px / size.h],
      "+": STEP,
      "=": STEP,
      "-": 1 / STEP,
      "0": null,
    };
    if (!(e.key in by)) return;
    e.preventDefault();
    const move = by[e.key];
    if (move == null) onPlace(stop, id, null);
    else if (typeof move === "number") change((p) => zoom(p, move));
    else change((p) => slide(p, move[0], move[1]));
  };

  const moved = view?.entry.moved ?? false;
  return (
    <figure
      ref={figure}
      className={cx("m-0 flex flex-col gap-v-1.5", !bare && "items-center")}
      data-hero-frame={id}
      data-hero-stop={stop}
      data-hero-key={frameKey}
      data-hero-pose={drawn}
    >
      <div
        className={cx(
          "relative box-content overflow-hidden rounded-md border border-line bg-deep",
          focusWithinRing,
        )}
        style={{ width: size.w * scale, height: size.h * scale }}
      >
        <iframe
          ref={iframe}
          src={src}
          title={`${title} at ${size.w} by ${size.h}`}
          tabIndex={-1}
          className="pointer-events-none absolute top-0 left-0 max-w-none origin-top-left border-0"
          style={{ width: size.w, height: size.h, transform: `scale(${scale})` }}
          onLoad={onLoad}
        />
        <div
          ref={catcher}
          role="application"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: the frame takes the drag, the wheel and the keys
          tabIndex={0}
          aria-label={`Move and size the statue in ${title} at ${size.w} by ${size.h}`}
          className="absolute inset-0 cursor-grab touch-none outline-none active:cursor-grabbing"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
        />
      </div>
      <figcaption
        className="flex flex-col gap-v-1"
        style={{ width: Math.max(size.w * scale, bare ? CAPTION.sheet : CAPTION.one) }}
      >
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-mono text-ui text-head">{name}</span>
          <span className="text-small text-dim">
            {note}
            {moved ? ", moved" : ""}
          </span>
        </div>
        {!bare && (
          <>
            <code className={cx(label, "break-words", moved && "text-head")} data-hero-values="">
              {view ? `lens: ${lensText(view.entry.tweak)}` : "measuring"}
            </code>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-v-1.5">
              <IconButton
                size="sm"
                label="Smaller"
                onClick={() => change((p) => zoom(p, 1 / STEP))}
              >
                <MinusIcon weight="tool" size="glyph" />
              </IconButton>
              <IconButton size="sm" label="Larger" onClick={() => change((p) => zoom(p, STEP))}>
                <PlusIcon weight="tool" size="glyph" />
              </IconButton>
              <Button size="sm" disabled={!moved} onClick={() => onPlace(stop, id, null)}>
                Reset
              </Button>
              <Button size="sm" disabled={!view} onClick={() => onCopy(frameKey)}>
                Copy
              </Button>
            </div>
          </>
        )}
      </figcaption>
    </figure>
  );
});

function Knob({
  name,
  shown,
  ...range
}: {
  name: string;
  shown: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className={cx(label, "flex items-center gap-x-2")}>
      {name}
      <span className="w-40">
        <input type="range" className={slider} data-hero-turn={name} {...range} />
      </span>
      <span className="w-14 text-head tabular-nums">{shown}</span>
    </label>
  );
}

function Fold({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="border-t border-line">
      <FoldSummary label={title} size="ui" padded />
      <div className="pt-v-1 pb-v-6">{children}</div>
    </details>
  );
}

export interface HeroLabProps {
  model: string;
  frame: string;
  landing: string;
  scenes: string[];
}

export function HeroLab({ model, frame, landing, scenes }: HeroLabProps) {
  const asked = useMemo(() => readLabAsked(location.search), []);
  const [saved, setSaved] = useState((): Saved => {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(STORE);
    } catch {}
    const kept = readSaved(raw, scenes.length);
    return {
      scene: Math.min(asked.scene ?? kept.scene, scenes.length - 1),
      scenes:
        asked.positions === null
          ? kept.scenes
          : (readPositions(asked.positions, scenes.length) ?? {}),
      screen: asked.screen ? sizeId(asked.screen) : kept.screen,
    };
  });
  const [layouts, setLayouts] = useState<Record<string, Layout>>({});
  const [swept, setSwept] = useState<Record<string, Layout>>({});
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const [renderer, setRenderer] = useState<HeroRenderer | null>(null);
  const [theme, setTheme] = useState<Theme>(themeNow);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [pasted, setPasted] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { scene } = saved;
  const state = sceneOf(saved, scene);
  const title = scenes[scene] ?? "";
  const sheet = asked.sheet;

  useEffect(() => {
    let dead = false;
    let made: HeroRenderer | null = null;
    createHeroRenderer(model).then(
      (r) => {
        if (dead) return r.dispose();
        made = r;
        setRenderer(r);
      },
      (e) => setError(e instanceof Error ? e.message : String(e)),
    );
    return () => {
      dead = true;
      made?.dispose();
    };
  }, [model]);

  useEffect(() => {
    const watch = new MutationObserver(() => setTheme(themeNow()));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (asked.theme) document.documentElement.dataset.theme = asked.theme;
    return () => watch.disconnect();
  }, [asked]);

  useEffect(() => {
    if (asked.any) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(saved));
    } catch {}
  }, [saved, asked]);

  useEffect(() => {
    if (!sheet) return;
    const hidden: HTMLElement[] = [];
    for (let el: HTMLElement | null = root.current; el && el !== document.body; ) {
      const parent: HTMLElement | null = el.parentElement;
      for (const other of parent?.children ?? []) {
        if (other === el || !(other instanceof HTMLElement) || other.hidden) continue;
        if (["SCRIPT", "STYLE", "LINK", "TEMPLATE"].includes(other.tagName)) continue;
        other.hidden = true;
        hidden.push(other);
      }
      el = parent;
    }
    return () => {
      for (const el of hidden) el.hidden = false;
    };
  }, [sheet]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const read = () =>
      setRoom({ w: el.clientWidth, h: Math.max(STAGE.least, innerHeight * STAGE.share) });
    const watch = new ResizeObserver(read);
    watch.observe(el);
    addEventListener("resize", read);
    return () => {
      watch.disconnect();
      removeEventListener("resize", read);
    };
  }, []);

  const size = useMemo<ScreenSize>(() => {
    const [w = 0, h = 0] = saved.screen.split("x").map(Number);
    return SIZES.find((s) => sizeId(s) === saved.screen) ?? { w, h, name: "" };
  }, [saved.screen]);
  const cells = useMemo<Cell[]>(() => {
    if (sheet === "screens") return SIZES.map((s) => ({ key: sizeId(s), stop: scene, size: s }));
    if (sheet) return scenes.map((_, stop) => ({ key: `${sizeId(size)}@${stop}`, stop, size }));
    return [{ key: sizeId(size), stop: scene, size }];
  }, [sheet, scenes, scene, size]);

  const onLayout = useCallback(
    (key: string, layout: Layout) => {
      setLayouts((all) => {
        if (JSON.stringify(all[key]) === JSON.stringify(layout)) return all;
        return sheet ? { ...all, [key]: layout } : { [key]: layout };
      });
    },
    [sheet],
  );
  const setSceneAt = useCallback((stop: number, to: (s: SceneState) => SceneState) => {
    setSaved((s) => withScene(s, stop, to(sceneOf(s, stop))));
  }, []);
  const onPlace = useCallback(
    (stop: number, id: string, place: Place | null) => {
      setSceneAt(stop, (s) => {
        const { [id]: _, ...rest } = s.places;
        return { ...s, places: place ? { ...rest, [id]: place } : rest };
      });
    },
    [setSceneAt],
  );

  const points = renderer?.points;
  const shared = useMemo(
    () => (points ? sharedCam(points, scene, state) : null),
    [points, scene, state],
  );
  const views = useMemo(() => {
    const all: Record<string, View> = {};
    if (!points) return all;
    for (const { key, stop, size } of cells) {
      const id = sizeId(size);
      const layout = layouts[key] ?? swept[id];
      if (!layout) continue;
      const its = saved.scenes[stop];
      const cam = its ? sharedCam(points, stop, its) : null;
      const view = viewOf(points, stop, id, layout, cam, its?.places[id]);
      if (view) all[key] = view;
    }
    return all;
  }, [points, cells, layouts, swept, saved.scenes]);

  const complete = SIZES.every((s) => layouts[sizeId(s)] ?? swept[sizeId(s)]);

  const rotation = rotationOf(shared);
  const entriesOf = (stop: number): HeroEntry[] => {
    if (!points) return [];
    const its = sceneOf(saved, stop);
    const cam = sharedCam(points, stop, its);
    return SIZES.flatMap((s) => {
      const id = sizeId(s);
      const layout = layouts[id] ?? swept[id];
      return (layout && viewOf(points, stop, id, layout, cam, its.places[id])?.entry) || [];
    });
  };
  const entries = entriesOf(scene);
  const text = copyText(entries, rotation, { stop: scene, title });
  const every = (): string => {
    if (!points) return "";
    const lines: SceneLines[] = [];
    scenes.forEach((heading, stop) => {
      const its = sceneOf(saved, stop);
      if (!changed(its)) return;
      lines.push({
        scene: { stop, title: heading },
        rotation: rotationOf(sharedCam(points, stop, its)),
        entries: entriesOf(stop),
      });
    });
    return lines.length ? everyText(lines) : "";
  };
  const measures = (): Record<string, Measure> => {
    const all: Record<string, Measure> = {};
    if (!points) return all;
    for (const { key, stop } of cells) {
      const view = views[key];
      if (!view || view.layout.stop !== stop) continue;
      const its = sceneOf(saved, stop);
      all[key] = measureOf(points, { stop, title: scenes[stop] ?? "" }, view, its.same);
    }
    return all;
  };
  const settled = (): boolean => {
    const figures = [...(root.current?.querySelectorAll<HTMLElement>("[data-hero-frame]") ?? [])];
    return (
      figures.length === cells.length &&
      (sheet !== null || complete) &&
      cells.every((c) => views[c.key]?.layout.stop === c.stop) &&
      figures.every((f) => {
        const page = f.querySelector("iframe")?.contentDocument;
        const { heroPose, heroDrawn } = f.dataset;
        return Boolean(heroPose) && heroPose === heroDrawn && page?.fonts.status === "loaded";
      })
    );
  };
  const load = useCallback(
    (set: unknown): boolean => {
      const found = readPositions(
        typeof set === "string" ? set : JSON.stringify(set),
        scenes.length,
      );
      if (found) setSaved((s) => withPositions(s, found));
      return Boolean(found);
    },
    [scenes.length],
  );
  const now = {
    scene,
    title,
    views,
    rotation,
    text,
    shared,
    saved,
    every,
    measures,
    settled,
    load,
  };
  const latest = useRef(now);
  latest.current = now;

  const onTurn = useCallback(
    (turn: Turn) => setSaved((s) => withScene(s, s.scene, turned(sceneOf(s, s.scene), turn))),
    [],
  );

  const copy = useCallback((what: string, said: string) => {
    void toClipboard(what).then((done) =>
      setNote(done ? said : "The clipboard refused. The text is under Copied Text."),
    );
  }, []);
  const onCopy = useCallback(
    (key: string) => {
      const { views, rotation, scene, title } = latest.current;
      const entry = views[key]?.entry;
      if (entry) copy(copyText([entry], rotation, { stop: scene, title }), `Copied ${entry.id}`);
    },
    [copy],
  );

  // Scripts read and drive the page through window.__heroLab().
  useEffect(() => {
    const scripted = window as unknown as { __heroLab?: () => typeof latest.current };
    scripted.__heroLab = () => latest.current;
    return () => {
      scripted.__heroLab = undefined;
    };
  }, []);

  const tall = asked.cell ?? SHEET.tall;
  const scaleOf = (s: ScreenSize) =>
    sheet
      ? Math.min(tall / s.h, (tall * SHEET.widest) / s.w)
      : Math.min(1, room.w / s.w, room.h / s.h);
  const frames = cells.map(({ key, stop, size: s }) => (
    <Frame
      key={sheet ? key : "one"}
      frameKey={key}
      stop={stop}
      size={s}
      src={frame}
      scale={scaleOf(s)}
      title={scenes[stop] ?? ""}
      name={sheet === "scenes" ? String(stop) : sizeId(s)}
      note={sheet === "scenes" ? (scenes[stop] ?? "") : s.name}
      bare={Boolean(sheet)}
      view={views[key]}
      theme={theme}
      renderer={renderer}
      onLayout={onLayout}
      onPlace={onPlace}
      onCopy={onCopy}
    />
  ));
  const ready = renderer ? "ready" : "loading";
  if (sheet) {
    const one = cells[0] ? sizeId(cells[0].size) : "";
    return (
      <div
        ref={root}
        className="flex flex-col gap-v-4"
        data-hero-lab={ready}
        data-hero-sheet={sheet}
      >
        {error && (
          <Notice variant="caution" lead="The statue did not load.">
            {error}
          </Notice>
        )}
        <p className={cx(label, "m-0 text-head")}>
          {sheet === "scenes" ? `${one}, every scene` : `scene ${scene}, ${title}, on every screen`}
        </p>
        <div className="flex flex-wrap items-start gap-x-4 gap-v-6">{frames}</div>
      </div>
    );
  }

  const movedCount = Object.keys(state.places).length;
  const changedScenes = scenes.filter((_, stop) => changed(sceneOf(saved, stop))).length;
  return (
    <div ref={root} className="flex flex-col gap-v-4" data-hero-lab={ready} data-hero-on={scene}>
      {error && (
        <Notice variant="caution" lead="The statue did not load.">
          {error}
        </Notice>
      )}
      <fieldset className="m-0 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-v-1.5 border-0 p-0">
        <legend className="sr-only">Scene</legend>
        {scenes.map((heading, stop) => (
          <Button
            key={heading}
            size="sm"
            variant={stop === scene ? "primary" : "default"}
            aria-pressed={stop === scene}
            data-hero-scene={stop}
            onClick={() => {
              setSaved((s) => ({ ...s, scene: stop }));
              setNote("");
            }}
          >
            {stop} {heading}
          </Button>
        ))}
      </fieldset>
      <ScreenPicker
        size={size}
        moved={new Set(Object.keys(state.places))}
        onPick={(screen) => setSaved((s) => ({ ...s, screen }))}
      />

      <div ref={stage} className="flex justify-center" data-hero-stage="">
        {room.w > 0 && frames}
      </div>
      <Sweep src={frame} onSwept={setSwept} />

      <div className="flex flex-wrap items-center gap-x-4 gap-v-2 border-t border-line pt-v-4">
        <label className={cx(label, "flex items-center gap-x-2")}>
          <input
            type="checkbox"
            className="size-sq-xs accent-accent"
            data-hero-same=""
            checked={state.same}
            onChange={(e) => {
              const same = e.currentTarget.checked;
              setSceneAt(scene, (s) => ({ ...s, same }));
            }}
          />
          Same rotation on every screen
        </label>
        {shared && (
          <>
            <Knob
              name="yaw"
              min={-TURN.yaw}
              max={TURN.yaw}
              step={TURN.step}
              value={shared.yaw * DEGREES}
              shown={`${(shared.yaw * DEGREES).toFixed(1)}°`}
              onChange={(e) => onTurn({ yaw: Number(e.currentTarget.value) / DEGREES })}
            />
            <Knob
              name="pitch"
              min={-TURN.pitch}
              max={TURN.pitch}
              step={TURN.step}
              value={shared.pitch * DEGREES}
              shown={`${(shared.pitch * DEGREES).toFixed(1)}°`}
              onChange={(e) => onTurn({ pitch: Number(e.currentTarget.value) / DEGREES })}
            />
            <Knob
              name="distance"
              min={Math.log(TURN.near)}
              max={Math.log(TURN.far)}
              step={0.01}
              value={Math.log(shared.d)}
              shown={shared.d.toFixed(2)}
              onChange={(e) => onTurn({ d: Math.exp(Number(e.currentTarget.value)) })}
            />
            <Button
              size="sm"
              disabled={!state.cam && !Object.keys(state.turn).length}
              data-hero-turn-reset=""
              onClick={() => setSceneAt(scene, (s) => ({ ...s, turn: {}, cam: null }))}
            >
              Reset Rotation
            </Button>
          </>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-v-2">
        <span className="flex-1 text-small text-dim" role="status">
          {note ||
            `${movedCount ? `${movedCount} of ${SIZES.length} screens moved` : "Nothing moved"}${complete ? "" : ", measuring the other screens"}${asked.any ? ", not saved while the address asks for a view" : ""}`}
        </span>
        <Button
          size="sm"
          disabled={!movedCount}
          onClick={() => {
            setSceneAt(scene, (s) => ({ ...s, places: {} }));
            setNote("");
          }}
        >
          Reset Every Screen
        </Button>
        <Button
          size="sm"
          disabled={!changedScenes || !complete}
          data-hero-every=""
          onClick={() =>
            copy(
              latest.current.every(),
              changedScenes === 1 ? "Copied 1 scene" : `Copied ${changedScenes} scenes`,
            )
          }
        >
          Copy Every Scene
        </Button>
        <Button
          size="sm"
          variant="primary"
          disabled={!entries.length || !complete}
          onClick={() => copy(latest.current.text, `Copied ${entries.length} screens`)}
        >
          Copy Every Screen
        </Button>
      </div>

      <div className="flex flex-col">
        <Fold title="Timing">
          <StoryTiming
            scenes={scenes}
            scene={scene}
            landing={landing}
            onScene={(stop) => {
              setSaved((s) => ({ ...s, scene: stop }));
              setNote("");
            }}
          />
        </Fold>
        <Fold title="Copied Text">
          <pre
            className="m-0 overflow-x-auto rounded-md border border-line bg-deep px-3 py-v-3 font-mono text-meta text-copy"
            data-hero-text=""
          >
            {text}
          </pre>
        </Fold>
        <Fold title="Load Positions">
          <div className="flex flex-col items-start gap-v-2">
            <label className={cx(label, "flex w-full flex-col gap-v-1")}>
              Paste copied text, or a set of positions as JSON, to load it over the scenes it names
              <textarea
                className="h-32 w-full rounded-md border border-line bg-deep px-3 py-v-2 font-mono text-meta text-copy"
                data-hero-paste=""
                spellCheck={false}
                value={pasted}
                onChange={(e) => setPasted(e.currentTarget.value)}
              />
            </label>
            <Button
              size="sm"
              disabled={!pasted.trim()}
              data-hero-load=""
              onClick={() => setNote(load(pasted) ? "Loaded" : "No positions in that text")}
            >
              Load
            </Button>
          </div>
        </Fold>
        <Fold title="How to Use">
          <p className="m-0 max-w-[90ch] text-small text-dim">
            Drag the frame to move her. Pinch to size her, or press the frame and use the wheel,
            which sizes her about the pointer. With the frame in focus the arrow keys move her one
            pixel of its screen, ten with Shift, plus and minus size her and 0 puts her back. A
            screen left alone shows her where the site's own rule seats her, and one you moved is
            copied as placed by hand, so the site keeps her exactly there. A move never turns her.
            Tick Same rotation on every screen to turn her the same way on all of them with the
            sliders, while each keeps its own position and size. Distance changes how steep the view
            looks and leaves her size alone. Copy gives the screen on show, Copy Every Screen the
            whole scene and Copy Every Scene each scene with something moved.
          </p>
        </Fold>
      </div>
    </div>
  );
}
