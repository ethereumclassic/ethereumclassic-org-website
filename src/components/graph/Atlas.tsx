import { type FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import type SigmaType from "sigma";
import type { Settings } from "sigma/settings";
import { fill } from "../../i18n/format";
import type { AtlasJson } from "../../surfaces/atlas";
import { Button, blackGround, cx, Field } from "../ui/primitives";
import { AtlasCard, AtlasZoom } from "./AtlasControls";
import { AtlasLegend } from "./AtlasLegend";
import { Loader } from "./AtlasLoader";
import { drawLabel, kindOrder, readColours } from "./atlas-colours";
import {
  buildGraph,
  fetchAtlas,
  loadLibraries,
  type NodeAttributes,
  type Phase,
} from "./atlas-data";
import { makeReducers } from "./atlas-reducers";
import {
  type CameraTarget,
  frameFor,
  fullView,
  hiddenKinds,
  labelSettings,
  toggleKind,
} from "./atlas-select";
import { bounds, canvasFrame, openPage, watchTheme } from "./draw";

export interface AtlasStrings {
  label: string;
  help: string;
  touchHelp: string;
  find: string;
  findPlaceholder: string;
  matches: string;
  noMatches: string;
  show: string;
  all: string;
  stubs: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  noScript: string;
  exploreIndex: string;
  open: string;
  dismiss: string;
  loading: string;
  drawing: string;
  failed: string;
  retry: string;
  kinds: Record<string, string>;
}

export interface AtlasProps {
  src: string;
  exploreIndex: string;
  strings: AtlasStrings;
}

export function Atlas({ src, exploreIndex, strings }: AtlasProps) {
  const findId = useId();
  const [data, setData] = useState<AtlasJson | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<Phase>({ at: "fetch", got: 0, total: 0 });
  const [attempt, setAttempt] = useState(0);
  const [swatches, setSwatches] = useState<Map<string, string> | null>(null);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  const [hideStubs, setHideStubs] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const renderer = useRef<SigmaType<NodeAttributes> | null>(null);
  const hovered = useRef<string | null>(null);
  const touch = useRef(false);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const n of data?.nodes ?? []) map.set(n.kind, (map.get(n.kind) ?? 0) + 1);
    return map;
  }, [data]);
  const kinds = useMemo(
    () => (data ? kindOrder.filter((k) => counts.has(k)) : kindOrder),
    [data, counts],
  );
  const hidden = useMemo(() => hiddenKinds(kinds, chosen), [kinds, chosen]);

  const matches = (() => {
    const q = query.trim().toLowerCase();
    if (!data || q.length < 2) return null;
    const found = new Set<string>();
    for (const n of data.nodes) {
      if (hidden.has(n.kind) || (hideStubs && n.stub)) continue;
      if (n.title.toLowerCase().includes(q)) found.add(n.key);
    }
    return found;
  })();

  const scale = useRef(1);
  const state = useRef({ hidden, hideStubs, matches, selected });
  state.current = { hidden, hideStubs, matches, selected };

  useEffect(() => {
    setHydrated(true);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: attempt is the retry trigger
  useEffect(() => {
    const abort = new AbortController();
    setPhase({ at: "fetch", got: 0, total: 0 });
    const libs = loadLibraries();
    let last = 0;
    fetchAtlas(src, abort.signal, (got, total) => {
      const now = performance.now();
      if (now - last < 60) return;
      last = now;
      setPhase({ at: "fetch", got, total });
    })
      .then(async (json) => {
        setPhase({ at: "draw" });
        await libs;
        if (!abort.signal.aborted) setData(json);
      })
      .catch(() => {
        if (!abort.signal.aborted) setPhase({ at: "error" });
      });
    return () => abort.abort();
  }, [src, attempt]);

  useEffect(() => {
    const box = stage.current;
    const outer = frame.current;
    if (!data || !box || !outer) return;
    let live = true;
    let instance: SigmaType<NodeAttributes> | null = null;
    let colours = readColours(outer);
    setSwatches(colours.kind);

    loadLibraries()
      .then(([{ default: Graph }, { default: Sigma }]) => {
        if (!live) return;
        const fit = Math.min(1, Math.max(0.55, box.clientWidth / 1200));
        const g = buildGraph(Graph, data, fit);
        scale.current = fit;
        const { nodeReducer, edgeReducer, refocus } = makeReducers(
          g,
          () => colours,
          state,
          hovered,
        );

        const settings: Partial<Settings<NodeAttributes>> = {
          allowInvalidContainer: true,
          zIndex: true,
          labelFont: colours.font,
          labelSize: 12,
          labelWeight: "400",
          ...labelSettings(state.current.hidden.size > 0, fit),
          minEdgeThickness: 0.5,
          minCameraRatio: 0.03,
          maxCameraRatio: 1.6,
          stagePadding: 24,
          nodeReducer: (key, attrs) => {
            refocus();
            return nodeReducer(key, attrs);
          },
          edgeReducer: (key) => edgeReducer(key),
          defaultDrawNodeLabel: (ctx, d) => drawLabel(ctx, d, colours, false),
          defaultDrawNodeHover: (ctx, d) => drawLabel(ctx, d, colours, true),
        };
        instance = new Sigma<NodeAttributes>(g, box, settings);
        renderer.current = instance;
        // Dev only hook: scripts find dots through the renderer.
        if (import.meta.env.DEV) Object.assign(box, { sigma: instance });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (live) setPhase({ at: "ready" });
          }),
        );

        instance.on("enterNode", ({ node }) => {
          if (touch.current) return;
          hovered.current = node;
          box.style.cursor = "pointer";
          box.dataset.hover = node;
          instance?.refresh({ skipIndexation: true });
        });
        instance.on("leaveNode", () => {
          if (touch.current) return;
          hovered.current = null;
          box.style.cursor = "";
          box.dataset.hover = "";
          instance?.refresh({ skipIndexation: true });
        });
        instance.on("clickNode", ({ node, event }) => {
          const original = event.original;
          const url = g.getNodeAttribute(node, "url");
          if (touch.current) {
            if (state.current.selected === node) openPage(url, false);
            else setSelected(node);
            return;
          }
          openPage(url, "metaKey" in original && (original.metaKey || original.ctrlKey));
        });
        instance.on("clickStage", () => setSelected(null));
        void document.fonts?.ready.then(() => instance?.refresh({ skipIndexation: true }));
      })
      .catch(() => {
        if (live) setPhase({ at: "error" });
      });

    // Touch and pen get tap-to-select. The pointer event fires before sigma's touch handlers,
    // so the flag is set in time.
    const onPointer = (event: PointerEvent) => {
      touch.current = event.pointerType !== "mouse";
      if (touch.current && hovered.current) hovered.current = null;
    };
    // A plain wheel never reaches sigma, so the page scrolls. Only a pinch (sent by browsers
    // as Ctrl wheel) or Ctrl or Cmd zooms.
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) event.stopPropagation();
    };
    outer.addEventListener("pointerdown", onPointer, { capture: true });
    outer.addEventListener("wheel", onWheel, { capture: true });

    const unwatch = watchTheme(() => {
      colours = readColours(outer);
      setSwatches(colours.kind);
      instance?.setSetting("labelFont", colours.font);
      instance?.refresh({ skipIndexation: true });
    });

    return () => {
      live = false;
      unwatch();
      outer.removeEventListener("pointerdown", onPointer, { capture: true });
      outer.removeEventListener("wheel", onWheel, { capture: true });
      instance?.kill();
      renderer.current = null;
    };
  }, [data]);

  // Hidden kinds change which dots can be picked, so those need a reindex.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the renderer reads state through a ref
  useEffect(() => {
    renderer.current?.setSettings(labelSettings(hidden.size > 0, scale.current));
    renderer.current?.refresh();
  }, [hidden, hideStubs]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: the renderer reads state through a ref
  useEffect(() => {
    renderer.current?.refresh({ skipIndexation: true });
  }, [query, selected]);

  useEffect(() => {
    if (!selected || !data) return;
    const n = data.nodes.find((node) => node.key === selected);
    if (n && (hidden.has(n.kind) || (hideStubs && n.stub))) setSelected(null);
  }, [hidden, hideStubs, selected, data]);

  const onFind = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const r = renderer.current;
    if (!r || !matches || matches.size === 0) return;
    const shown = [...matches].flatMap((key) => {
      const d = r.getNodeDisplayData(key);
      return d ? [d] : [];
    });
    const { minX, minY, maxX, maxY } = bounds(shown);
    if (!Number.isFinite(minX)) return;
    const span = Math.max(maxX - minX, maxY - minY);
    const ratio = Math.min(1, Math.max(0.12, span * 1.8 + 0.05));
    void r
      .getCamera()
      .animate({ x: (minX + maxX) / 2, y: (minY + maxY) / 2, ratio }, { duration: 400 });
    setSelected([...matches][0]);
  };

  const moveCamera = (target: CameraTarget) => {
    const camera = renderer.current?.getCamera();
    if (!camera) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) camera.setState(target);
    else void camera.animate(target, { duration: 500 });
  };
  const select = (next: Set<string>) => {
    setChosen(next);
    const r = renderer.current;
    if (!r) return;
    const off = hiddenKinds(kinds, next);
    if (off.size === 0) return moveCamera(fullView);
    const graph = r.getGraph();
    const shown = graph.nodes().flatMap((key) => {
      const attrs = graph.getNodeAttributes(key);
      if (off.has(attrs.kind) || (hideStubs && attrs.stub)) return [];
      const d = r.getNodeDisplayData(key);
      return d ? [d] : [];
    });
    moveCamera(frameFor(shown));
  };
  const toggle = (kind: string) => select(toggleKind(chosen, kind));

  const picked = selected && data ? data.nodes.find((n) => n.key === selected) : undefined;
  const ready = phase.at === "ready";

  const matchLine = matches
    ? matches.size > 0
      ? fill(strings.matches, { n: matches.size })
      : strings.noMatches
    : "";
  const matchCount = (
    <span
      aria-live="polite"
      data-atlas-matches
      title={matchLine || undefined}
      className="flex-none font-mono text-meta text-dim"
    >
      <span aria-hidden="true">{matches ? matches.size : ""}</span>
      <span className="sr-only">{matchLine}</span>
    </span>
  );

  return (
    <div data-atlas data-ready={ready ? "" : undefined} className={blackGround}>
      <div ref={frame} data-graph-canvas aria-busy={!ready} className={canvasFrame}>
        <div
          data-atlas-toolbar
          className="flex flex-wrap items-center gap-x-4 gap-v-2 border-b border-line bg-deep px-3 py-v-2 md:px-4"
        >
          <div data-atlas-controls className="flex items-center gap-x-3 max-md:w-full">
            <search className="min-w-0 max-md:flex-1">
              <form onSubmit={onFind}>
                <Field
                  id={findId}
                  type="search"
                  value={query}
                  disabled={!data}
                  placeholder={strings.find}
                  aria-label={strings.find}
                  onChange={(e) => setQuery(e.currentTarget.value)}
                  boxClassName="w-56 max-w-full max-md:w-full"
                  trailing={matchCount}
                />
              </form>
            </search>
            <Button
              size="md"
              aria-expanded={legendOpen}
              onClick={() => setLegendOpen((open) => !open)}
              className="md:hidden"
            >
              {strings.show} {chosen.size > 0 ? `${chosen.size}/${kinds.length}` : strings.all}
            </Button>
          </div>
          <AtlasLegend
            kinds={kinds}
            chosen={chosen}
            all={strings.all}
            onAll={() => select(new Set())}
            swatches={swatches}
            counts={counts}
            labels={strings.kinds}
            show={strings.show}
            stubs={strings.stubs}
            stubCount={data?.nodes.filter((n) => n.stub).length ?? 0}
            hideStubs={hideStubs}
            onStubs={() => setHideStubs((off) => !off)}
            open={legendOpen}
            disabled={!data}
            onToggle={toggle}
          />
        </div>
        <div className="relative">
          <div
            ref={stage}
            role="img"
            aria-label={fill(strings.label, { n: data?.nodes.length ?? 0 })}
            className={cx(
              "relative aspect-square w-full touch-none transition-opacity duration-300 motion-reduce:transition-none",
              ready ? "opacity-100" : "opacity-0",
            )}
          />
          {!ready && (
            <Loader
              phase={phase}
              hydrated={hydrated}
              strings={strings}
              exploreIndex={exploreIndex}
              onRetry={() => setAttempt((n) => n + 1)}
            />
          )}
          {ready && <AtlasZoom camera={() => renderer.current?.getCamera()} labels={strings} />}
          {picked && (
            <AtlasCard
              kind={strings.kinds[picked.kind] ?? picked.kind}
              title={picked.title}
              url={picked.url}
              open={strings.open}
              dismiss={strings.dismiss}
              onDismiss={() => setSelected(null)}
            />
          )}
        </div>
        <p data-graph-help className="m-0 border-t border-line px-3 py-v-2 text-meta text-dim">
          <span className="pointer-coarse:hidden">{strings.help}</span>
          <span className="hidden pointer-coarse:inline">{strings.touchHelp}</span>
        </p>
      </div>
    </div>
  );
}
