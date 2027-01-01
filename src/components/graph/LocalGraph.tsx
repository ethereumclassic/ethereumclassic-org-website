import { type PointerEvent as ReactPointerEvent, useEffect, useId, useRef, useState } from "react";
import type { LocalGraphData } from "../../graph/local";
import { fill } from "../../i18n/format";
import { cx, EntityRow, FoldSummary, kickerClass, RowList, ultraBreakout } from "../ui/primitives";
import {
  canvasFrame,
  clip,
  fitView,
  haloText,
  hitTest,
  localGraphHeight,
  localGraphPad,
  openPage,
  type Palette,
  prepareCanvas,
  pressAction,
  readPalette,
  stretchPoints,
  type View,
  watchTheme,
} from "./draw";

export interface LocalGraphStrings {
  title: string;
  label: string;
  help: string;
  list: string;
  further: string;
  through: string;
  omitted: string;
  kinds: Record<string, string>;
}

export interface LocalGraphProps {
  data: LocalGraphData;
  strings: LocalGraphStrings;
}

interface Point {
  x: number;
  y: number;
  fx?: number | null;
  fy?: number | null;
  index?: number;
}

const radius = (hop: number) => (hop === 0 ? 9 : hop === 1 ? 6 : 4);

export function LocalGraph({ data, strings }: LocalGraphProps) {
  const headingId = useId();
  const [ready, setReady] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const points = useRef<Point[]>(data.nodes.map((n) => ({ x: n.x, y: n.y })));
  const view = useRef<View>({ scale: 1, dx: 0, dy: 0 });
  const size = useRef({ width: 0, height: 0 });
  const hover = useRef(-1);
  const palette = useRef<Palette | null>(null);
  const font = useRef("system-ui, sans-serif");
  const drag = useRef<{ index: number; x: number; y: number; moved: boolean; tab: boolean } | null>(
    null,
  );
  const simulation = useRef<{
    alphaTarget(a: number): { restart(): unknown };
    stop(): void;
  } | null>(null);

  const draw = () => {
    const el = canvas.current;
    if (!el || !palette.current) return;
    const { width, height } = size.current;
    const ctx = prepareCanvas(el, width, height);
    if (!ctx) return;
    const p = palette.current;
    const v = view.current;
    const at = (i: number) => ({
      x: points.current[i].x * v.scale + v.dx,
      y: points.current[i].y * v.scale + v.dy,
    });
    const lit = hover.current;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = p.hairline;
    for (const e of data.edges) {
      const a = at(e.source);
      const b = at(e.target);
      const on = lit >= 0 && (e.source === lit || e.target === lit);
      ctx.strokeStyle = on ? p.fg : p.border;
      ctx.globalAlpha = lit >= 0 && !on ? 0.5 : 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    data.nodes.forEach((n, i) => {
      const { x, y } = at(i);
      const r = radius(n.hop);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = n.hop === 0 ? p.fg : n.stub ? p.bg : p.node;
      ctx.fill();
      ctx.lineWidth = n.stub ? p.strong : p.hairline;
      ctx.strokeStyle = n.stub ? p.node : p.bg;
      ctx.stroke();
      if (i === lit || n.hop === 0) {
        ctx.lineWidth = p.strong;
        ctx.strokeStyle = p.fg;
        ctx.beginPath();
        ctx.arc(x, y, r + 3, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    ctx.textBaseline = "middle";
    data.nodes.forEach((n, i) => {
      if (n.hop === 2 && i !== lit) return;
      if (width < 640 && n.hop === 1 && i !== lit) return;
      const { x, y } = at(i);
      ctx.font = `${n.hop === 0 || i === lit ? "600 " : ""}12px ${font.current}`;
      const label = clip(n.title, i === lit ? 80 : 28);
      const left = x > width - 160;
      ctx.textAlign = left ? "right" : "left";
      const tx = left ? x - radius(n.hop) - 5 : x + radius(n.hop) + 5;
      haloText(ctx, label, tx, y, p.bg, i === lit || n.hop === 0 ? p.fg : p.muted);
    });
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: draw reads refs only
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    palette.current = readPalette(el);
    font.current = getComputedStyle(el).getPropertyValue("--sans").trim() || font.current;
    setReady(true);
    const resize = () => {
      const width = el.clientWidth;
      if (width === 0) return;
      const height = localGraphHeight(width);
      size.current = { width, height };
      points.current = stretchPoints(data.nodes, width, height);
      view.current = fitView(points.current, width, height, localGraphPad);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const unwatch = watchTheme(() => {
      palette.current = readPalette(el);
      draw();
    });
    return () => {
      observer.disconnect();
      unwatch();
      simulation.current?.stop();
    };
  }, []);

  const local = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const startSimulation = async () => {
    if (simulation.current) return simulation.current;
    const d3 = await import("d3-force");
    const nodes = points.current;
    nodes.forEach((n, i) => {
      n.index = i;
    });
    nodes[0].fx = nodes[0].x;
    nodes[0].fy = nodes[0].y;
    const sim = d3
      .forceSimulation(nodes)
      .force(
        "link",
        d3.forceLink(data.edges.map((e) => ({ source: e.source, target: e.target }))).distance(60),
      )
      .force("charge", d3.forceManyBody().strength(-140))
      .force("collide", d3.forceCollide(12))
      .alpha(0.3)
      .on("tick", draw);
    simulation.current = sim;
    return sim;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const { x, y } = local(event);
    const index = hitTest(points.current, view.current, x, y, 12);
    const action = pressAction(event);
    if (index < 0 || !action) return;
    // A middle press would start the browser's autoscroll.
    if (action === "tab") event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A pointer the browser no longer tracks cannot be captured, the press still counts.
    }
    drag.current = { index, x, y, moved: false, tab: action === "tab" };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const { x, y } = local(event);
    const d = drag.current;
    if (d) {
      if (!d.moved && Math.hypot(x - d.x, y - d.y) < 4) return;
      if (!d.moved) {
        d.moved = true;
        void startSimulation().then((sim) => sim.alphaTarget(0.3).restart());
      }
      const point = points.current[d.index];
      point.fx = (x - view.current.dx) / view.current.scale;
      point.fy = (y - view.current.dy) / view.current.scale;
      point.x = point.fx;
      point.y = point.fy;
      draw();
      return;
    }
    const index = hitTest(points.current, view.current, x, y, 12);
    if (index !== hover.current) {
      hover.current = index;
      event.currentTarget.style.cursor = index >= 0 ? "pointer" : "default";
      event.currentTarget.dataset.hover = index >= 0 ? (data.nodes[index]?.key ?? "") : "";
      draw();
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.moved) {
      openPage(data.nodes[d.index].url, d.tab || event.metaKey || event.ctrlKey);
      return;
    }
    const point = points.current[d.index];
    if (d.index !== 0) {
      point.fx = null;
      point.fy = null;
    }
    simulation.current?.alphaTarget(0);
  };

  const onPointerLeave = () => {
    if (drag.current || hover.current < 0) return;
    hover.current = -1;
    draw();
  };

  const first = data.nodes.filter((n) => n.hop === 1);
  const second = data.nodes.filter((n) => n.hop === 2);
  const groups = new Map<string, typeof first>();
  for (const n of first) groups.set(n.via, [...(groups.get(n.via) ?? []), n]);

  return (
    <section
      data-section="local-graph"
      data-pagefind-ignore
      aria-labelledby={headingId}
      className="mt-section"
    >
      <h2 id={headingId} className="mt-0 mb-v-3">
        {strings.title}
      </h2>
      <div
        ref={wrap}
        data-graph-canvas
        data-width="ultra"
        hidden={!ready}
        className={cx(canvasFrame, ultraBreakout)}
      >
        <canvas
          ref={canvas}
          className="block touch-pan-y"
          role="img"
          aria-label={fill(strings.label, {
            title: data.nodes[0]?.title ?? "",
            n: data.nodes.length - 1,
          })}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerLeave}
        />
      </div>
      <details data-graph-list open={!ready} className="mt-v-3">
        <FoldSummary label={strings.list} size="small" />
        <dl className="m-0">
          {[...groups].map(([via, nodes]) => (
            <div key={via}>
              <dt className={groupHead}>{via}</dt>
              <dd className="m-0">
                <RowList>
                  {nodes.map((n) => (
                    <NodeRow key={n.key} node={n} kindLabel={strings.kinds[n.kind] ?? n.kind} />
                  ))}
                </RowList>
              </dd>
            </div>
          ))}
          {second.length > 0 && (
            <div>
              <dt className={groupHead}>{strings.further}</dt>
              <dd className="m-0">
                <RowList>
                  {second.map((n) => (
                    <NodeRow
                      key={n.key}
                      node={n}
                      kindLabel={strings.kinds[n.kind] ?? n.kind}
                      through={
                        n.parent !== undefined
                          ? fill(strings.through, { name: data.nodes[n.parent]?.title ?? "" })
                          : undefined
                      }
                    />
                  ))}
                </RowList>
              </dd>
            </div>
          )}
        </dl>
        {data.omitted > 0 && <p>{fill(strings.omitted, { n: data.omitted })}</p>}
      </details>
    </section>
  );
}

const groupHead = cx("mt-v-4 mb-v-2", kickerClass({ tone: "dim" }));

function NodeRow({
  node,
  kindLabel,
  through,
}: {
  node: { url: string; title: string; stub: boolean; kind: string };
  kindLabel: string;
  through?: string;
}) {
  return (
    <EntityRow
      size="dense"
      title={node.title}
      href={node.url}
      stub={node.stub}
      label={kindLabel}
      meta={through ? [through] : undefined}
      hooks={{ "data-kind": node.kind }}
    />
  );
}
