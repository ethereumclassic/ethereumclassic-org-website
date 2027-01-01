import { type CSSProperties, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { fillOrEmpty } from "../../../i18n/format";
import { getLocale, intlLocale } from "../../../i18n/locales";
import { cx } from "../../ui/primitives";
import type { CircuitData, CircuitItem } from "./circuit-data";
import {
  type Board,
  branchLen,
  geometry,
  LANE_GAP,
  type Placed,
  patchLanes,
  place,
  pryRun,
  raceLen,
} from "./circuit-layout";
import { DATE_HEIGHT, TIERS, type Tier } from "./circuit-text";
import { monthsOf } from "./circuit-time";

function held(title: string) {
  const at = title.lastIndexOf(" · ");
  if (at < 0 || title.length - at > 20) return title;
  return (
    <>
      {title.slice(0, at)} · <span className="whitespace-nowrap">{title.slice(at + 3)}</span>
    </>
  );
}

export interface CircuitProps {
  data: CircuitData;
  locale?: string;
}

/**
 * With the More link's margin this matches the section's bottom padding, so the link sits
 * midway.
 */
const BOARD_TAIL = 48;

export function Circuit({ data, locale = "en" }: CircuitProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [measured, setMeasured] = useState<Record<string, number>>({});
  // -1 draws nothing yet, matching the server render. A <noscript> style in the page shows the
  // whole board without JS.
  const [head, setHead] = useState(-1);
  const [reduced, setReduced] = useState(false);
  const [shake, setShake] = useState(0);
  const hit = useRef(new Set<string>());
  const number = useMemo(() => new Intl.NumberFormat(intlLocale(locale)), [locale]);
  const dir = getLocale(locale).dir;
  const label = dir === "rtl" ? ({ direction: "rtl", textAnchor: "end" } as const) : ({} as const);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(query.matches);
    set();
    query.addEventListener("change", set);
    return () => query.removeEventListener("change", set);
  }, []);

  // landing/circuit.css names the layout in --cx-tier through container queries on the column.
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const read = () => {
      const t = getComputedStyle(el).getPropertyValue("--cx-tier").trim();
      setTier((TIERS as readonly string[]).includes(t) ? (t as Tier) : "d");
    };
    // The parent <astro-island> is display: contents and never resizes, so watch the first
    // ancestor that has a box.
    let host = el.parentElement;
    while (host && getComputedStyle(host).display === "contents") host = host.parentElement;
    const ro = new ResizeObserver(read);
    ro.observe(host ?? el);
    read();
    return () => ro.disconnect();
  }, []);

  const items = data.items;
  const etcItems = useMemo(() => items.filter((i) => !i.future), [items]);
  const T0 = etcItems[0] ? monthsOf(etcItems[0].date) : 0;
  const T_END = monthsOf(data.head.date);
  const patchLane = useMemo(() => patchLanes(data.patches, items), [data.patches, items]);
  const LANES = Math.max(0, ...patchLane) + 1;

  const boards = useMemo(() => {
    const out = {} as Record<Tier, Board>;
    for (const t of TIERS) {
      const g = geometry(t, LANES);
      const heights = { ...data.heights[t] };
      if (t === tier) {
        for (const [id, h] of Object.entries(measured)) {
          if (h > (heights[id] ?? 0) + 1) heights[id] = h;
        }
      }
      const lay = place(g, items, heights, T_END, data.split);
      const lastY = lay.future.length ? (lay.future.at(-1) as Placed).y : lay.yEnd;
      const H =
        Math.max(
          lastY,
          ...[...lay.placed, ...lay.future].map((p) => p.ly + (heights[p.e.id] ?? 56)),
        ) + BOARD_TAIL;
      out[t] = { g, lay, H };
    }
    return out;
  }, [LANES, data.heights, tier, measured, items, T_END, data.split]);
  const active = boards[tier ?? "d"];

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el || !tier) return;
    const measure = () => {
      const out: Record<string, number> = {};
      for (const n of el.querySelectorAll<HTMLElement>(".cx-cap[data-id]")) {
        if (n.dataset.id) out[n.dataset.id] = n.offsetHeight;
      }
      setMeasured((old) =>
        Object.keys(out).some((k) => Math.abs((old[k] ?? 0) - (out[k] ?? 0)) > 1) ? out : old,
      );
    };
    void document.fonts?.ready.then(measure);
  }, [tier]);

  useEffect(() => {
    if (reduced) {
      setHead(1e9);
      return;
    }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrap.current;
        if (el) setHead(window.innerHeight * 0.62 - el.getBoundingClientRect().top);
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const prog = (a: number, b: number) =>
    reduced ? 1 : Math.min(1, Math.max(0, (head - a) / Math.max(1, b - a)));
  const lit = (y: number) => head >= y - 2;
  const attacks = etcItems.filter((e) => e.reorgDepth);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on each step of the head, as in 181
  useEffect(() => {
    if (reduced || !tier) return;
    const RACE = raceLen(active.g.mobile);
    for (const a of attacks) {
      const y0 = active.lay.yOf[a.id] ?? 0;
      const p = prog(y0, y0 + RACE);
      if (p >= 1 && !hit.current.has(a.id)) {
        hit.current.add(a.id);
        setShake((s) => s + 1);
      }
      if (p < 0.5) hit.current.delete(a.id);
    }
  }, [head]);
  useEffect(() => {
    if (!shake) return;
    const el = wrap.current;
    el?.classList.remove("jolt");
    void el?.offsetWidth;
    el?.classList.add("jolt");
  }, [shake]);

  const svg = (t: Tier) => {
    const { g, lay, H } = boards[t];
    const { placed, future, yOf, yAt, tAt, yEnd } = lay;
    const now = (() => {
      if (reduced) return undefined;
      if (head < yAt(T0)) return data.scrubStart || undefined;
      if (head >= yEnd) return data.strings.now;
      const t = tAt(head);
      let label: string | undefined;
      for (const s of data.scrub) {
        if (monthsOf(`${s.month}-01`) > t) break;
        label = s.label;
      }
      return label;
    })();
    const RACE = raceLen(g.mobile);
    const ySplit = yOf[data.split] ?? g.top;
    const yMerge = yOf[data.merge] ?? yEnd;
    const er = g.mobile ? 5 : 8;
    const ethPath = `M${g.xE} ${ySplit} H${g.xH - er} Q${g.xH} ${ySplit} ${g.xH} ${ySplit + er} V${yMerge}`;
    const clip = `cx-rev-${t}`;

    const hr = g.hr;
    const hx = (h: number) =>
      hr ? hr[0] + (Math.min(h, data.hashrateMax) / data.hashrateMax) * (hr[1] - hr[0]) : 0;
    const monthY = (month: string) =>
      yAt(Math.min(T_END, Math.max(T0, monthsOf(`${month}-01`) + 0.5)));
    // A plain call, never a component, so the render on every scroll frame reconciles the
    // marks in place.
    const hrLabel = (m: {
      key?: string;
      x: number;
      y: number;
      r: number;
      label: string;
      date: string;
      mark?: boolean;
    }) => (
      <g className={m.mark ? "cx-hr-peak cx-hr-mark" : "cx-hr-peak"} key={m.key}>
        <circle cx={m.x} cy={m.y} r={m.r} />
        <text x={m.x + 9} y={m.y - 2} {...label}>
          {m.label}
        </text>
        <text x={m.x + 9} y={m.y + 11} {...label}>
          {m.date}
        </text>
      </g>
    );
    const graph = (() => {
      if (!hr || !data.months.length) return null;
      const pts = data.months.map(
        (m) => `${hx(m.hashrate).toFixed(1)} ${monthY(m.month).toFixed(1)}`,
      );
      const y0 = monthY(data.months[0]?.month ?? "").toFixed(1);
      const y1 = monthY(data.months.at(-1)?.month ?? "").toFixed(1);
      const peak = data.peak;
      return (
        <g className="cx-hr" clipPath={`url(#${clip})`}>
          <path d={`M${hr[0]} ${y0} L${pts.join(" L")} L${hr[0]} ${y1} Z`} className="cx-hr-area" />
          <path d={`M${pts.join(" L")}`} className="cx-hr-line" />
          {data.marks.map((m) =>
            hrLabel({
              key: m.month,
              x: hx(m.hashrate),
              y: monthY(m.month),
              r: 2.5,
              label: m.label,
              date: m.date,
              mark: true,
            }),
          )}
          {peak
            ? hrLabel({
                x: hx(peak.hashrate),
                y: monthY(peak.month),
                r: 3,
                label: peak.label,
                date: peak.date,
              })
            : null}
        </g>
      );
    })();

    const nowAt = now
      ? g.mobile
        ? { x: g.xE - 32, tick: [g.xE - 6, g.xE - 24] as const }
        : { x: g.xE + 44, tick: [g.xE + 8, g.xE + 36] as const }
      : undefined;
    const nowLength = [...(now ?? "")].reduce(
      (w, c) => w + ((c.codePointAt(0) ?? 0) > 0x2e7f ? 11 : 11 * 0.62),
      0,
    );
    const tickY = Math.min(Math.max(head, yAt(T0)), yEnd);
    const idle = head < yAt(T0);
    const nowY = Math.max(tickY, yAt(T0) + nowLength);

    const tunnel = (() => {
      if (!data.tunnel) return null;
      const y0 = yOf[data.tunnel.from];
      const y1 = yOf[data.tunnel.to];
      if (y0 == null || y1 == null) return null;
      const th = g.mobile ? 12 : 17;
      const f = g.mobile ? 6 : 9;
      const clear = g.mobile ? 20 : 26;
      const a0 = y0 + clear;
      const a1 = y1 - clear;
      const rails = `M${g.xE - th} ${a0} V${a1} M${g.xE + th} ${a0} V${a1}`;
      const mouths = `M${g.xE - th - f} ${a0 - f} L${g.xE - th} ${a0} M${g.xE + th + f} ${a0 - f} L${g.xE + th} ${a0} M${g.xE - th - f} ${a1 + f} L${g.xE - th} ${a1} M${g.xE + th + f} ${a1 + f} L${g.xE + th} ${a1}`;
      return <path d={`${rails} ${mouths}`} className="cx-tunnel" />;
    })();

    const pryBlock = (x: number, y: number, s: number) => {
      const [before, after] = pryRun(g.mobile);
      const pry = prog(y - before, y + after);
      const h = s / 2;
      const r = 5;
      const seam = -s * 0.3;
      const lid = h + seam;
      const w = s * 0.15;
      const tine = s * 0.5;
      const neck = tine + s * 0.15;
      const fork = `M0 ${-w} H${tine} Q${neck} ${-w} ${neck} 0 Q${neck} ${w} ${tine} ${w} H0 M0 0 H${s * 1.4}`;
      return (
        <g
          className={`cx-pry${pry > 0 ? " on" : ""}`}
          transform={`translate(${x} ${y}) scale(${g.mobile ? 1 : -1} 1)`}
          style={{ "--cx-pry-at": pry.toFixed(3) } as CSSProperties}
        >
          <g transform={`translate(${h - s * 0.18} ${seam})`}>
            <path d={fork} className="cx-fork" />
          </g>
          <path
            d={`M${-h} ${seam} H${h} V${h - r} Q${h} ${h} ${h - r} ${h} H${r - h} Q${-h} ${h} ${-h} ${h - r} Z`}
            className="cx-shell"
          />
          <g transform={`translate(${-h} ${seam})`}>
            <path
              d={`M0 0 V${r - lid} Q0 ${-lid} ${r} ${-lid} H${s - r} Q${s} ${-lid} ${s} ${r - lid} V0 Z`}
              className="cx-shell cx-lid"
            />
          </g>
        </g>
      );
    };

    const pad = (p: Placed) => {
      const e = p.e;
      const x = e.lane === "etc" ? g.xE : g.xH;
      const on = lit(p.y);
      const s = g.mobile ? 24 : 30;
      const pried = e.id === data.split;
      const cls = cx(
        "cx-pad",
        on && "on",
        e.lane === "eth" && "eth",
        e.id === data.merge && "merge",
        e.kind === "incident" && "fault",
        e.patched && "patched",
        e.off && "off",
        e.future && "future",
      );
      const cx0 =
        e.lane === "etc"
          ? g.mobile
            ? g.xE + s / 2
            : x - s / 2 - 2
          : x + (g.mobile ? -s / 2 : s / 2 + 2);
      const cx1 = g.mobile ? g.etcL[0] - 6 : e.lane === "etc" ? g.etcL[1] + 8 : g.ethL[0] - 8;
      const ly = p.ly + 14;
      return (
        <g key={e.id} className={cls} data-pad={e.id}>
          <path
            d={`M${cx0} ${p.y} L${cx0 + (cx1 - cx0) * 0.35} ${p.y} L${cx1} ${ly}`}
            className="cx-leader"
          />
          {e.kind === "era" ? (
            <rect
              x={x - s * 0.7}
              y={p.y - 2.5}
              width={s * 1.4}
              height={5}
              rx={2.5}
              className="cx-gold"
            />
          ) : e.symbol ? (
            <>
              {pried ? (
                pryBlock(x, p.y, s)
              ) : (
                <rect x={x - s / 2} y={p.y - s / 2} width={s} height={s} rx={5} />
              )}
              <use
                href={`#${e.symbol}`}
                x={x - s * 0.36}
                y={p.y - s * (pried ? 0.31 : 0.36)}
                width={s * 0.72}
                height={s * 0.72}
                className="cx-sym"
              />
            </>
          ) : (
            <rect x={x - s * 0.32} y={p.y - s * 0.22} width={s * 0.64} height={s * 0.44} rx={3} />
          )}
        </g>
      );
    };

    const lastFuture = future.findLast((p) => p.e.lane === "etc");
    const lastEth = future.findLast((p) => p.e.lane === "eth");
    return (
      <svg
        key={t}
        width={g.W}
        height={H}
        viewBox={`0 0 ${g.W} ${H}`}
        className={`cx-svg cx-tier-${t}`}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clip}>
            <rect x={0} y={0} width={g.W} height={Math.max(0, head)} className="cx-rev-rect" />
          </clipPath>
        </defs>

        {graph}

        <path d={`M${g.xE} ${yAt(T0)} L${g.xE} ${yEnd}`} className="cx-ghost" />
        <path d={ethPath} className="cx-ghost eth" />
        <path
          d={`M${g.xH} ${yMerge} L${g.xH} ${lastEth?.y ?? yEnd}`}
          className="cx-ghost eth cx-dotted"
        />
        {lastFuture ? (
          <path d={`M${g.xE} ${yEnd} L${g.xE} ${lastFuture.y}`} className="cx-ghost cx-dotted" />
        ) : null}

        <g clipPath={`url(#${clip})`}>
          <path d={`M${g.xE} ${yAt(T0)} L${g.xE} ${yEnd}`} className="cx-trace" />
          {tunnel}
          <path d={ethPath} className="cx-trace eth" />
          <path d={`M${g.xH} ${yMerge} L${g.xH} ${yEnd}`} className="cx-trace eth cx-dotted" />
        </g>

        {data.patches.map((patch, k) => {
          const y0 = yOf[patch.from];
          const y1 = yOf[patch.to];
          if (y0 == null || y1 == null) return null;
          const gap = g.mobile ? 10 : LANE_GAP;
          const x1 = g.xE + (g.mobile ? 12 : 17);
          const together = [
            ...new Set(
              data.patches.flatMap((other, j) => {
                const a = yOf[other.from];
                const b = yOf[other.to];
                return a != null && b != null && a < y1 && b > y0 ? [patchLane[j] ?? 0] : [];
              }),
            ),
          ].sort((a, b) => a - b);
          const slot = together.indexOf(patchLane[k] ?? 0);
          const lane = g.mobile
            ? (g.xE + g.xH) / 2 + (slot - (together.length - 1) / 2) * gap
            : g.xH - 30 - (LANES - 1 - (patchLane[k] ?? 0)) * gap;
          const r = g.mobile ? 5 : 8;
          const d = `M${g.xH} ${y0} H${lane + r} Q${lane} ${y0} ${lane} ${y0 + r} V${y1 - r} Q${lane} ${y1} ${lane - r} ${y1} H${x1}`;
          const p = prog(y0, y1);
          const id = `${t}-${k}`;
          return (
            <g key={patch.to + patch.from} className={`cx-patch${lit(y1) ? " on" : ""}`}>
              <defs>
                <linearGradient
                  id={`cx-pg-${id}`}
                  gradientUnits="userSpaceOnUse"
                  x1={lane}
                  y1={y0}
                  x2={lane}
                  y2={y1}
                >
                  <stop offset="0" className="cx-stop-eth" />
                  <stop offset="1" className="cx-stop-etc" />
                </linearGradient>
                <mask id={`cx-pm-${id}`} maskUnits="userSpaceOnUse">
                  <path
                    d={d}
                    pathLength={1}
                    className="cx-patch-reveal"
                    style={{ strokeDashoffset: 1 - p }}
                  />
                </mask>
              </defs>
              <path
                d={d}
                stroke={`url(#cx-pg-${id})`}
                mask={`url(#cx-pm-${id})`}
                className="cx-patch-line"
              />
            </g>
          );
        })}

        {attacks.map((a) => {
          const y0 = yOf[a.id] ?? 0;
          const { w, run } = branchLen(a.reorgDepth ?? 0, g.mobile);
          const r = g.mobile ? 4 : 7;
          const xo = g.xE + w;
          const y1 = y0 + run;
          const d = `M${g.xE + (g.mobile ? 12 : 16)} ${y0} H${xo - r} Q${xo} ${y0} ${xo} ${y0 + r} V${y1 - r} Q${xo} ${y1} ${xo - r} ${y1} H${g.xE}`;
          const p = prog(y0, y0 + RACE);
          return (
            <g key={a.id} className={`cx-reorg${lit(y0) ? " on" : ""}${p >= 1 ? " landed" : ""}`}>
              <path d={d} pathLength={1} style={{ strokeDashoffset: 1 - p }} />
              <circle cx={g.xE} cy={y1} r={g.mobile ? 10 : 16} className="cx-spark" />
            </g>
          );
        })}

        {nowAt ? (
          <path
            d={`M${g.xE} ${tickY} H${nowAt.tick[1]}`}
            className={`cx-now-tick${idle ? " idle" : ""}`}
          />
        ) : null}
        {!reduced && head >= yAt(T0) && head < yEnd ? (
          <circle cx={g.xE} cy={head} r={g.mobile ? 4 : 5} className="cx-bead" />
        ) : null}
        {placed.map(pad)}
        {future.map(pad)}

        <g className={`cx-headpad${lit(yEnd) ? " on" : ""}`}>
          <rect x={g.xE - 14} y={yEnd - 14} width={28} height={28} rx={5} />
          <circle cx={g.xE} cy={yEnd} r={5} />
        </g>
        {nowAt ? (
          <g className={`cx-now${idle ? " idle" : ""}`}>
            <text
              x={nowAt.x}
              y={nowY}
              dominantBaseline="central"
              textAnchor="start"
              transform={`rotate(-90 ${nowAt.x} ${nowY})`}
            >
              {now}
            </text>
          </g>
        ) : null}
      </svg>
    );
  };

  type Vars = Record<string, string>;
  const place3 = (box: (b: Board) => [number, number, number]): Vars => {
    const out: Vars = {};
    for (const t of TIERS) {
      const [top, left, width] = box(boards[t]);
      out[`--cx-y-${t}`] = `${top}px`;
      out[`--cx-x-${t}`] = `${left}px`;
      out[`--cx-cw-${t}`] = `${width}px`;
    }
    return out;
  };

  const caption = (e: CircuitItem) => {
    const ly = active.lay.yOf[e.id];
    const cls = cx(
      "cx-cap",
      tier && ly != null && lit(ly) && "on",
      e.lane === "eth" && "eth",
      e.kind === "incident" && "fault",
      e.kind === "era" && "era",
      e.future && "future",
    );
    const style = place3(({ g, lay }) => {
      const [x0, x1] = e.lane === "etc" ? g.etcL : g.ethL;
      return [(lay.yOf[e.id] ?? 0) - 14 - DATE_HEIGHT, x0, x1 - x0];
    });
    return (
      <div key={e.id} data-id={e.id} className={cls} style={style} dir={dir}>
        {e.planned ? (
          <span className="cx-date">{e.planned}</span>
        ) : (
          <time className="cx-date" dir="ltr" dateTime={e.date}>
            {e.date.slice(0, 10).replaceAll("-", ".")}
          </time>
        )}
        <h3>{e.url ? <a href={e.url}>{held(e.title)}</a> : held(e.title)}</h3>
        {e.meta ? <p className={e.future ? "cx-meta" : "cx-meta sr-only"}>{e.meta}</p> : null}
        {e.kind !== "era" && e.text ? (
          <p className="cx-detail">
            {e.text}
            {e.spec ? (
              <>
                {" "}
                <a className="cx-spec" href={e.spec.href}>
                  {e.spec.label}
                </a>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    );
  };

  const boardVars: Vars = {};
  for (const t of TIERS) {
    boardVars[`--cx-w-${t}`] = `${boards[t].g.W}px`;
    boardVars[`--cx-h-${t}`] = `${boards[t].H}px`;
  }
  const futureItems = items.filter((i) => i.future);
  return (
    <div className="cx-board" ref={wrap} style={boardVars} data-circuit="" dir="ltr">
      {(tier ? [tier] : TIERS).map(svg)}
      {data.hashrateAlt ? (
        <p id="cx-hr-d" className="cx-hr-alt sr-only">
          {data.hashrateAlt}
        </p>
      ) : null}
      {etcItems.map(caption)}
      <div
        className={`cx-cap cx-end${tier && lit(active.lay.yEnd) ? " on" : ""}`}
        dir={dir}
        style={place3(({ g, lay }) => [
          lay.yEnd - 14 - DATE_HEIGHT,
          g.etcL[0],
          g.etcL[1] - g.etcL[0],
        ])}
      >
        <time className="cx-date" dir="ltr" dateTime={data.head.date}>
          {data.head.date.slice(0, 10).replaceAll("-", ".")}
        </time>
        <h3>{fillOrEmpty(data.strings.head, { n: number.format(data.head.block) })}</h3>
        <p className="cx-meta">
          {fillOrEmpty(data.strings.headLine, { seconds: data.head.seconds })}
        </p>
      </div>
      {futureItems.map(caption)}
    </div>
  );
}
