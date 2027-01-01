import {
  type KeyboardEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { DAY_MS } from "../../live/chart-points";
import { ChevronRightIcon, MinusIcon, PlusIcon, ResetIcon } from "../ui/Icons";
import { Button, cx, focusRing, IconButton, insetFrame, kickerClass } from "../ui/primitives";

export type ChartPoint = [number, number];

export interface ChartSeries {
  key: string;
  label: string;
  points: readonly ChartPoint[];
  tone?: "accent" | "head";
  reference?: boolean;
}

export type PresetId = "week" | "month" | "year" | "all";

export interface ChartWords {
  ranges: Record<PresetId, string>;
  range: string;
  zoomIn: string;
  zoomOut: string;
  earlier: string;
  later: string;
  reset: string;
  keys: string;
  none: string;
}

const W = 1000;
const H = 300;

const presetSpans: Record<PresetId, number> = {
  week: 7 * DAY_MS,
  month: 30 * DAY_MS,
  year: 365 * DAY_MS,
  all: Number.POSITIVE_INFINITY,
};

export function niceStep(span: number, count = 4): number {
  if (!(span > 0)) return 1;
  const raw = span / count;
  const p = 10 ** Math.floor(Math.log10(raw));
  for (const s of [1, 2, 2.5, 5, 10]) if (raw <= s * p) return s * p;
  return 10 * p;
}

export function axisOf(values: readonly number[]): { min: number; max: number; ticks: number[] } {
  let lo = Number.POSITIVE_INFINITY;
  let hi = Number.NEGATIVE_INFINITY;
  for (const v of values) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  if (lo > hi) [lo, hi] = [0, 0];
  const fromZero = lo >= 0 && lo < hi * 0.4;
  const base = fromZero ? 0 : lo;
  const step = niceStep(hi - base || Math.abs(hi) || 1);
  const min = Math.floor(base / step) * step;
  const max = Math.max(Math.ceil(hi / step) * step, min + step);
  const ticks: number[] = [];
  for (let t = min; t <= max + step / 2; t += step) ticks.push(t);
  return { min, max, ticks };
}

export function thin(points: readonly ChartPoint[], max = 800): ChartPoint[] {
  if (points.length <= max) return [...points];
  const size = Math.ceil(points.length / max);
  const out = points.filter((_, i) => (i + 1) % size === 0);
  const last = points.at(-1) as ChartPoint;
  if (out.at(-1) !== last) out.push(last);
  return out;
}

export function clampView(
  from: number,
  span: number,
  domain: readonly [number, number],
  least: number,
): [number, number] {
  const whole = domain[1] - domain[0];
  const width = Math.min(Math.max(span, Math.min(least, whole)), whole);
  const start = Math.min(Math.max(from, domain[0]), domain[1] - width);
  return [start, start + width];
}

export function zoomView(
  view: readonly [number, number],
  factor: number,
  at: number,
  domain: readonly [number, number],
  least: number,
): [number, number] {
  const span = view[1] - view[0];
  const whole = domain[1] - domain[0];
  const next = Math.min(Math.max(span * factor, Math.min(least, whole)), whole);
  const share = span > 0 ? (at - view[0]) / span : 0.5;
  return clampView(at - share * next, next, domain, least);
}

export function clipPoints(
  points: readonly ChartPoint[],
  view: readonly [number, number],
): { inside: ChartPoint[]; drawn: ChartPoint[] } {
  const [v0, v1] = view;
  const inside: ChartPoint[] = [];
  let before: ChartPoint | undefined;
  let after: ChartPoint | undefined;
  for (const p of points) {
    if (p[0] < v0) before = p;
    else if (p[0] <= v1) inside.push(p);
    else {
      after = p;
      break;
    }
  }
  const cross = (a: ChartPoint, b: ChartPoint, t: number): ChartPoint => [
    t,
    a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]),
  ];
  const drawn = [...inside];
  const first = inside[0] ?? after;
  const last = inside.at(-1) ?? before;
  if (before && first && first[0] > v0) drawn.unshift(cross(before, first, v0));
  if (after && last && last[0] < v1) drawn.push(cross(last, after, v1));
  return { inside, drawn };
}

export function nearestIndex(points: readonly ChartPoint[], time: number): number {
  if (points.length === 0) return -1;
  let lo = 0;
  let hi = points.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if ((points[mid] as ChartPoint)[0] < time) lo = mid + 1;
    else hi = mid;
  }
  const prev = points[lo - 1];
  return prev && time - prev[0] <= (points[lo] as ChartPoint)[0] - time ? lo - 1 : lo;
}

function usualStep(points: readonly ChartPoint[]): number {
  const gaps: number[] = [];
  for (let i = Math.max(1, points.length - 40); i < points.length; i++)
    gaps.push((points[i] as ChartPoint)[0] - (points[i - 1] as ChartPoint)[0]);
  gaps.sort((a, b) => a - b);
  return gaps[gaps.length >> 1] ?? DAY_MS;
}

export const LINE_GAP_MS = 45 * DAY_MS;

export function linePath(
  points: readonly ChartPoint[],
  xOf: (t: number) => number,
  yOf: (v: number) => number,
  alone = false,
): string {
  let d = "";
  points.forEach(([t, v], i) => {
    const at = `${xOf(t).toFixed(1)} ${yOf(v).toFixed(1)}`;
    const before = points[i - 1];
    const after = points[i + 1];
    const starts = !before || t - before[0] > LINE_GAP_MS;
    const ends = !after || after[0] - t > LINE_GAP_MS;
    if (alone) d += starts && ends ? `M${at}L${at}` : "";
    else d += starts ? `M${at}${ends ? `L${at}` : ""}` : `L${at}`;
  });
  return d;
}

export function areaPath(
  points: readonly ChartPoint[],
  xOf: (t: number) => number,
  yOf: (v: number) => number,
  base: number,
): string {
  let d = "";
  let from: number | undefined;
  let run = 0;
  points.forEach(([t, v], i) => {
    const before = points[i - 1];
    const after = points[i + 1];
    const starts = !before || t - before[0] > LINE_GAP_MS;
    const ends = !after || after[0] - t > LINE_GAP_MS;
    const x = xOf(t);
    if (starts) {
      from = x;
      run = 0;
      d += ends ? "" : `M${x.toFixed(1)} ${base.toFixed(1)}`;
    }
    if (starts && ends) return;
    d += `L${x.toFixed(1)} ${yOf(v).toFixed(1)}`;
    run += 1;
    if (ends && from !== undefined && run > 1) d += `L${x.toFixed(1)} ${base.toFixed(1)}Z`;
  });
  return d;
}

const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function timeTicks(view: readonly [number, number]): { at: number; text: string }[] {
  const [v0, v1] = view;
  const span = v1 - v0;
  const out: { at: number; text: string }[] = [];
  if (!(span > 0)) return out;
  const years = span / (365 * DAY_MS);
  if (years > 2) {
    const every = years > 16 ? 4 : years > 8 ? 2 : 1;
    for (let y = new Date(v0).getUTCFullYear() + 1; Date.UTC(y, 0, 1) < v1; y += every)
      out.push({ at: Date.UTC(y, 0, 1), text: String(y) });
    return out;
  }
  if (span > 100 * DAY_MS) {
    const start = new Date(v0);
    const every = span > 400 * DAY_MS ? 6 : span > 200 * DAY_MS ? 3 : 2;
    let m = start.getUTCFullYear() * 12 + start.getUTCMonth() + 1;
    m += (every - (m % every)) % every;
    const monthAt = (n: number) => Date.UTC(Math.floor(n / 12), n % 12, 1);
    for (; monthAt(m) < v1; m += every) {
      const at = monthAt(m);
      out.push({ at, text: new Date(at).toISOString().slice(0, 7) });
    }
    return out;
  }
  const fine = span < 3 * DAY_MS;
  for (let i = 1; i < 4; i++) {
    const at = v0 + (span * i) / 4;
    out.push({
      at,
      text: fine ? `${new Date(at).toISOString().slice(11, 16)} UTC` : isoDay(at),
    });
  }
  return out;
}

const toneStroke = { accent: "stroke-accent", head: "stroke-head" } as const;
const toneFill = { accent: "bg-accent", head: "bg-head" } as const;
const toneText = { accent: "text-accent", head: "text-head" } as const;

export interface ChartProps {
  id: string;
  series: readonly ChartSeries[];
  words: ChartWords;
  summary: (shown: { from: number; to: number; low: number; high: number }) => string;
  formatValue: (value: number, axis?: boolean) => string;
  formatTime: (ms: number, fine: boolean) => string;
  presets?: readonly PresetId[];
  marker?: { time: number; value: number; label: string };
  band?: { from: number; label: string };
  endLabels?: boolean;
  legend?: boolean;
  aside?: ReactNode;
  axisWidth?: string;
  onEngage?: () => void;
}

export function Chart({
  id,
  series,
  words,
  summary,
  formatValue,
  formatTime,
  presets = ["week", "month", "year", "all"],
  marker,
  band,
  endLabels = false,
  legend = false,
  aside,
  axisWidth = "4.5rem",
  onEngage,
}: ChartProps) {
  const [view, setView] = useState<[number, number] | undefined>();
  const [hover, setHover] = useState<number | undefined>();
  const [select, setSelect] = useState<[number, number] | undefined>();
  const groundId = `ground-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const engaged = useRef(false);
  const pointers = useRef(new Map<number, { x0: number; x: number; touch: boolean }>());
  const gesture = useRef<
    | { kind: "select"; id: number }
    | { kind: "pan"; id: number; view: [number, number] }
    | { kind: "pinch"; view: [number, number]; gap: number; at: number }
    | undefined
  >(undefined);

  useEffect(() => setReady(true), []);

  const domain = useMemo<[number, number]>(() => {
    let lo = Number.POSITIVE_INFINITY;
    let hi = Number.NEGATIVE_INFINITY;
    for (const s of series) {
      const first = s.points[0];
      const last = s.points.at(-1);
      if (first && first[0] < lo) lo = first[0];
      if (last && last[0] > hi) hi = last[0];
    }
    return lo <= hi ? [lo, hi] : [0, 0];
  }, [series]);
  const primary = series.find((s) => s.points.length > 0);
  const least = useMemo(() => 4 * usualStep(primary?.points ?? []), [primary]);
  const whole = domain[1] - domain[0];
  const shownView: [number, number] = view
    ? clampView(view[0], view[1] - view[0], domain, least)
    : domain;
  const [v0, v1] = shownView;
  const span = v1 - v0;
  const zoomed = span < whole;

  const clipped = useMemo(
    () =>
      series.map((s) => {
        const { inside, drawn } = clipPoints(s.points, [v0, v1]);
        return { ...s, inside: thin(inside), drawn: thin(drawn, 802) };
      }),
    [series, v0, v1],
  );
  const read = clipped.find((s) => s.inside.length > 0);
  const values = clipped.flatMap((s) => s.drawn.map((p) => p[1]));
  const axis = axisOf(values.length > 0 ? values : [0]);
  const xOf = (t: number) => (span > 0 ? ((t - v0) / span) * W : W / 2);
  const yOf = (v: number) => H - ((v - axis.min) / (axis.max - axis.min)) * H;
  const pct = (x: number) => `${(x / W) * 100}%`;
  const fine = span < 10 * DAY_MS;

  const engage = () => {
    if (engaged.current) return;
    engaged.current = true;
    onEngage?.();
  };
  const put = (next: [number, number]) => {
    const held = clampView(next[0], next[1] - next[0], domain, least);
    setView(held[1] - held[0] >= whole ? undefined : held);
  };
  const timeAt = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return v0;
    return v0 + (Math.min(Math.max(clientX - rect.left, 0), rect.width) / rect.width) * span;
  };
  const widthOf = () => box.current?.getBoundingClientRect().width || 1;
  const zoomBy = (factor: number, at = hover ?? (v0 + v1) / 2) => {
    engage();
    put(zoomView(shownView, factor, at, domain, least));
  };
  const panBy = (share: number) => {
    engage();
    put([v0 + share * span, v1 + share * span]);
  };

  // Bound by hand because React's wheel listener is passive and cannot stop the page zooming.
  // A plain wheel must still scroll the page.
  const wheel = useRef<(e: WheelEvent) => void>(() => {});
  wheel.current = (e: WheelEvent) => {
    if (whole <= 0) return;
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      zoomBy(Math.exp(e.deltaY * 0.01), timeAt(e.clientX));
    } else if (zoomed && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      panBy(e.deltaX / widthOf());
    }
  };
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const on = (e: WheelEvent) => wheel.current(e);
    el.addEventListener("wheel", on, { passive: false });
    return () => el.removeEventListener("wheel", on);
  }, []);

  const pinchOf = () => {
    const [a, b] = [...pointers.current.values()];
    if (!a || !b) return;
    return { gap: Math.max(Math.abs(a.x - b.x), 24), mid: (a.x + b.x) / 2 };
  };
  const onDown = (e: ReactPointerEvent) => {
    if (whole <= 0) return;
    engage();
    const touch = e.pointerType === "touch";
    pointers.current.set(e.pointerId, { x0: e.clientX, x: e.clientX, touch });
    if (pointers.current.size === 2) {
      const pinch = pinchOf();
      if (pinch)
        gesture.current = { kind: "pinch", view: shownView, gap: pinch.gap, at: timeAt(pinch.mid) };
      setSelect(undefined);
      setHover(undefined);
      return;
    }
    setHover(timeAt(e.clientX));
    if (touch || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    gesture.current =
      e.shiftKey && zoomed
        ? { kind: "pan", id: e.pointerId, view: shownView }
        : { kind: "select", id: e.pointerId };
  };
  const onMove = (e: ReactPointerEvent) => {
    const held = pointers.current.get(e.pointerId);
    if (held) held.x = e.clientX;
    const g = gesture.current;
    if (g?.kind === "pinch") {
      const pinch = pinchOf();
      const rect = box.current?.getBoundingClientRect();
      if (!pinch || !rect) return;
      const next = Math.min(Math.max(((g.view[1] - g.view[0]) * g.gap) / pinch.gap, least), whole);
      const from = g.at - ((pinch.mid - rect.left) / rect.width) * next;
      put([from, from + next]);
      return;
    }
    if (g?.kind === "pan" && held) {
      const moved = ((held.x - held.x0) / widthOf()) * (g.view[1] - g.view[0]);
      put([g.view[0] - moved, g.view[1] - moved]);
      return;
    }
    if (g?.kind === "select" && held) {
      if (Math.abs(held.x - held.x0) > 6)
        setSelect([timeAt(Math.min(held.x0, held.x)), timeAt(Math.max(held.x0, held.x))]);
      else setSelect(undefined);
    }
    setHover(timeAt(e.clientX));
  };
  const onUp = (e: ReactPointerEvent) => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (g?.kind === "pinch") {
      if (pointers.current.size < 2) gesture.current = undefined;
      return;
    }
    gesture.current = undefined;
    if (g?.kind === "select" && select && e.type === "pointerup") {
      put(select);
      setHover(undefined);
    }
    setSelect(undefined);
  };

  const picked = (() => {
    if (hover === undefined || !read) return;
    const i = nearestIndex(read.inside, hover);
    const point = read.inside[i];
    return point ? { i, time: point[0] } : undefined;
  })();
  const onKey = (e: KeyboardEvent) => {
    if (!read || whole <= 0) return;
    const count = read.inside.length;
    const at = picked?.i ?? count - 1;
    const step = e.shiftKey ? 10 : 1;
    const go = (i: number) => {
      engage();
      if (i < 0 && v0 > domain[0]) {
        put([v0 - span / 10, v1 - span / 10]);
        setHover(v0 - span / 10);
      } else if (i >= count && v1 < domain[1]) {
        put([v0 + span / 10, v1 + span / 10]);
        setHover(v1 + span / 10);
      } else setHover(read.inside[Math.min(Math.max(i, 0), count - 1)]?.[0]);
    };
    if (e.key === "ArrowLeft") go(at - step);
    else if (e.key === "ArrowRight") go(picked ? at + step : at);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(count - 1);
    else if (e.key === "+" || e.key === "=") zoomBy(0.5, picked?.time);
    else if (e.key === "-" || e.key === "_") zoomBy(2, picked?.time);
    else if (e.key === "0") setView(undefined);
    else if (e.key === "Escape") {
      if (picked) setHover(undefined);
      else setView(undefined);
    } else return;
    e.preventDefault();
  };

  const offered = presets.filter((p) => p === "all" || presetSpans[p] < whole);
  const active = offered.find((p) =>
    p === "all"
      ? !zoomed
      : zoomed && v1 >= domain[1] && Math.abs(span - presetSpans[p]) < least / 8,
  );
  const lows = values.length > 0 ? Math.min(...values) : 0;
  const highs = values.length > 0 ? Math.max(...values) : 0;
  const label = `${summary({ from: v0, to: v1, low: lows, high: highs })} ${words.keys}`;
  const ticks = timeTicks(shownView);
  const atEnd = v1 >= domain[1];
  const plotHeight = "h-56 md:h-72";

  return (
    <div
      data-chart={id}
      data-chart-zoomed={zoomed ? "" : undefined}
      className={cx(insetFrame, "px-3 py-4 md:px-6")}
    >
      <div className="mb-v-3 flex flex-wrap items-center gap-x-2 gap-v-2">
        {offered.length > 1 ? (
          // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own box and legend
          <div role="group" aria-label={words.range} className="flex flex-wrap gap-x-1.5 gap-v-1.5">
            {offered.map((p) => (
              <Button
                key={p}
                size="sm"
                variant={active === p ? "primary" : "default"}
                aria-pressed={active === p}
                data-chart-range={p}
                onClick={() => {
                  engage();
                  setHover(undefined);
                  if (p === "all") setView(undefined);
                  else put([domain[1] - presetSpans[p], domain[1]]);
                }}
              >
                {words.ranges[p]}
              </Button>
            ))}
          </div>
        ) : null}
        {whole > least ? (
          <div className="flex gap-x-1.5" data-chart-zoom="">
            <IconButton
              size="sm"
              label={words.earlier}
              disabled={!ready || v0 <= domain[0]}
              onClick={() => panBy(-0.5)}
            >
              <ChevronRightIcon flip={false} className="rotate-180" />
            </IconButton>
            <IconButton
              size="sm"
              label={words.later}
              disabled={!ready || v1 >= domain[1]}
              onClick={() => panBy(0.5)}
            >
              <ChevronRightIcon flip={false} />
            </IconButton>
            <IconButton
              size="sm"
              label={words.zoomOut}
              disabled={!zoomed}
              onClick={() => zoomBy(2)}
            >
              <MinusIcon />
            </IconButton>
            <IconButton
              size="sm"
              label={words.zoomIn}
              disabled={!ready || span <= least}
              onClick={() => zoomBy(0.5)}
            >
              <PlusIcon />
            </IconButton>
            <IconButton
              size="sm"
              label={words.reset}
              disabled={!zoomed}
              data-chart-reset=""
              onClick={() => {
                setView(undefined);
                setHover(undefined);
              }}
            >
              <ResetIcon />
            </IconButton>
          </div>
        ) : null}
        {aside ? <div className="ms-auto flex items-center gap-x-3">{aside}</div> : null}
      </div>
      {legend ? (
        <ul className="m-0 mb-v-3 flex list-none flex-wrap gap-x-5 gap-v-1 p-0" aria-hidden="true">
          {series.map((s) => (
            <li key={s.key} className="flex items-center gap-2 text-small text-copy">
              <span className={cx("inline-block h-strong w-4", toneFill[s.tone ?? "accent"])} />
              {s.label}
            </li>
          ))}
        </ul>
      ) : null}
      <div
        className="grid gap-x-2"
        style={{
          gridTemplateColumns: `${axisWidth} minmax(0,1fr)${endLabels ? " auto" : ""}`,
        }}
      >
        <div className={cx("relative", plotHeight)} aria-hidden="true">
          {axis.ticks.map((t) => (
            <span
              key={t}
              className="absolute end-0 -translate-y-1/2 font-mono text-micro whitespace-nowrap text-dim tabular-nums"
              style={{ top: `${100 - ((t - axis.min) / (axis.max - axis.min)) * 100}%` }}
            >
              <bdi>{formatValue(t, true)}</bdi>
            </span>
          ))}
        </div>
        <div
          ref={box}
          dir="ltr"
          className={cx(
            "relative touch-pan-y select-none",
            plotHeight,
            focusRing,
            ready && whole > 0 && "cursor-crosshair",
          )}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: the keys move the readout and the view
          tabIndex={0}
          role="img"
          aria-label={label}
          data-chart-plot=""
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch" && !pointers.current.has(e.pointerId))
              setHover(undefined);
          }}
          onDoubleClick={() => setView(undefined)}
          onKeyDown={onKey}
          onBlur={() => setHover(undefined)}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 block h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {band && band.from < v1 ? (
              <rect
                x={xOf(Math.max(band.from, v0))}
                y={0}
                width={W - xOf(Math.max(band.from, v0))}
                height={H}
                className="fill-accent-wash"
              />
            ) : null}
            {axis.ticks.map((t) => (
              <line
                key={t}
                x1={0}
                x2={W}
                y1={yOf(t)}
                y2={yOf(t)}
                className={cx(
                  "stroke-hairline",
                  t === axis.min ? "stroke-line-strong" : "stroke-line",
                )}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <defs>
              {clipped.map((s) => (
                <linearGradient
                  key={s.key}
                  id={`${groundId}-${s.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                  className={toneText[s.tone ?? "accent"]}
                >
                  <stop offset="0" stopColor="currentColor" stopOpacity={0.28} />
                  <stop offset="1" stopColor="currentColor" stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            {clipped
              .filter((s) => !s.reference)
              .map((s) => (
                <path
                  key={`${s.key}-ground`}
                  d={areaPath(s.drawn, xOf, yOf, H)}
                  fill={`url(#${groundId}-${s.key})`}
                  stroke="none"
                  data-series-ground={s.key}
                />
              ))}
            {clipped.map((s) => (
              <path
                key={s.key}
                d={linePath(s.drawn, xOf, yOf)}
                fill="none"
                className={toneStroke[s.tone ?? "accent"]}
                strokeWidth={marker ? 1.25 : 2}
                strokeOpacity={s.reference ? 0.52 : 1}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                data-series={s.key}
              />
            ))}
            {clipped.map((s) => {
              const dots = linePath(s.drawn, xOf, yOf, true);
              return dots ? (
                <path
                  key={`${s.key}-dots`}
                  d={dots}
                  fill="none"
                  className={toneStroke[s.tone ?? "accent"]}
                  strokeWidth={6}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  data-series-dots={s.key}
                />
              ) : null;
            })}
            {select ? (
              <rect
                x={xOf(select[0])}
                y={0}
                width={xOf(select[1]) - xOf(select[0])}
                height={H}
                className="fill-accent-wash"
                data-chart-select=""
              />
            ) : null}
            {picked ? (
              <line
                x1={xOf(picked.time)}
                x2={xOf(picked.time)}
                y1={0}
                y2={H}
                className="stroke-line-strong"
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
          </svg>
          {marker && marker.time >= v0 && marker.time <= v1 && (
            <div
              data-chart-marker=""
              className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-head ring-2 ring-black"
              style={{ left: pct(xOf(marker.time)), top: `${(yOf(marker.value) / H) * 100}%` }}
            >
              <span
                className="absolute bottom-full mb-1 whitespace-nowrap bg-inset px-1 font-mono text-xs text-head"
                style={{ [xOf(marker.time) > W / 2 ? "right" : "left"]: 6 }}
              >
                <bdi>{marker.label}</bdi>
              </span>
            </div>
          )}
          {band && band.from < v1 ? (
            <span
              className={cx(
                "pointer-events-none absolute top-1 ms-1.5",
                kickerClass({ mono: true, size: "micro" }),
              )}
              style={{ left: `min(${pct(xOf(Math.max(band.from, v0)))}, 100% - 6rem)` }}
              aria-hidden="true"
            >
              <bdi>{band.label}</bdi>
            </span>
          ) : null}
          {picked ? (
            <>
              {clipped.map((s) => {
                const p = s.inside[nearestIndex(s.inside, picked.time)];
                return p && p[0] === picked.time ? (
                  <span
                    key={s.key}
                    className={cx(
                      "pointer-events-none absolute size-2.5 -translate-1/2 rounded-pill",
                      toneFill[s.tone ?? "accent"],
                    )}
                    style={{ left: pct(xOf(p[0])), top: `${(yOf(p[1]) / H) * 100}%` }}
                  />
                ) : null;
              })}
              <div
                data-chart-tip=""
                aria-live="polite"
                className={cx(
                  "pointer-events-none absolute top-0 z-10 flex flex-col rounded-sm border border-line bg-alt px-2 py-v-1 whitespace-nowrap",
                  xOf(picked.time) > W / 2 ? "-translate-x-full -ms-2" : "ms-2",
                )}
                style={{ left: pct(xOf(picked.time)) }}
              >
                {clipped.map((s) => {
                  const p = s.inside[nearestIndex(s.inside, picked.time)];
                  const value = p && p[0] === picked.time ? formatValue(p[1]) : words.none;
                  return (
                    <span key={s.key} className="flex items-baseline justify-between gap-x-3">
                      {series.length > 1 ? (
                        <bdi className="text-micro text-copy">{s.label}</bdi>
                      ) : null}
                      <strong className="font-mono text-small text-head tabular-nums">
                        <bdi>{value}</bdi>
                      </strong>
                    </span>
                  );
                })}
                <bdi className="text-micro text-dim">{formatTime(picked.time, fine)}</bdi>
              </div>
            </>
          ) : null}
        </div>
        {endLabels ? (
          <div className={cx("relative w-16", plotHeight)} aria-hidden="true">
            {atEnd
              ? clipped.map((s) => {
                  const end = s.inside.at(-1);
                  return end && end[0] === domain[1] ? (
                    <span
                      key={s.key}
                      className="absolute start-0 -translate-y-1/2 font-mono text-micro text-head tabular-nums"
                      style={{ top: `${(yOf(end[1]) / H) * 100}%` }}
                    >
                      <bdi>{formatValue(end[1], true)}</bdi>
                    </span>
                  ) : null;
                })
              : null}
          </div>
        ) : null}
        <div />
        <div className="relative mt-v-1.5 h-5" dir="ltr" aria-hidden="true">
          {ticks.map((t, i) => (
            <span
              key={t.at}
              className={cx(
                "absolute top-0 -translate-x-1/2 font-mono text-micro whitespace-nowrap text-dim",
                ticks.length > 2 && t.text.length > 4 && i % 2 === 1 && "max-sm:hidden",
              )}
              style={{ left: pct(xOf(t.at)) }}
            >
              {t.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Sparkline({
  points,
  tone = "accent",
  className,
}: {
  points: readonly ChartPoint[];
  tone?: "accent" | "head";
  className?: string;
}) {
  const groundId = `spark-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (points.length < 2) return null;
  const W = 100;
  const H = 32;
  const PAD = 2;
  const from = (points[0] as ChartPoint)[0];
  const to = (points.at(-1) as ChartPoint)[0];
  let low = Number.POSITIVE_INFINITY;
  let high = Number.NEGATIVE_INFINITY;
  for (const [, v] of points) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  const xOf = (t: number) => (to > from ? ((t - from) / (to - from)) * W : W / 2);
  const yOf = (v: number) =>
    high > low ? H - PAD - ((v - low) / (high - low)) * (H - 2 * PAD) : H / 2;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      data-sparkline=""
      className={cx("block w-full overflow-visible", toneText[tone], className)}
    >
      <defs>
        <linearGradient id={groundId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity={0.28} />
          <stop offset="1" stopColor="currentColor" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath(points, xOf, yOf, H)} fill={`url(#${groundId})`} stroke="none" />
      <path
        d={linePath(points, xOf, yOf)}
        fill="none"
        className={toneStroke[tone]}
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
