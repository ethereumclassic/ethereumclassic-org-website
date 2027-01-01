import { cx, frame } from "../ui/primitives";

export const canvasFrame = cx(frame, "overflow-hidden bg-ink");

const fallbackNode = "#8a8f8c";

export interface Palette {
  fg: string;
  muted: string;
  border: string;
  bg: string;
  node: string;
  hairline: number;
  strong: number;
}

/**
 * A custom property reads back unresolved (calc and var), so the browser resolves it as a border
 * width.
 */
function themeLength(element: Element, name: string, fallback: number): number {
  const probe = document.createElement("span");
  probe.style.cssText = `position:absolute;visibility:hidden;border-top:var(${name}) solid`;
  element.appendChild(probe);
  const px = Number.parseFloat(getComputedStyle(probe).borderTopWidth);
  probe.remove();
  return Number.isFinite(px) ? px : fallback;
}

export function readPalette(element: Element): Palette {
  const style = getComputedStyle(element);
  const v = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  return {
    fg: v("--green", "oklch(85.8% 0.092 165)"),
    muted: v("--dim", "oklch(100% 0 0 / 0.5)"),
    border: v("--line", "oklch(100% 0 0 / 0.14)"),
    bg: v("--ink", "oklch(17.6% 0.009 169)"),
    node: v("--graph-node", fallbackNode),
    hairline: themeLength(element, "--theme-border", 1),
    strong: themeLength(element, "--border-width-strong", 2),
  };
}

export function watchTheme(onChange: () => void): () => void {
  const theme = new MutationObserver(onChange);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => theme.disconnect();
}

export const localGraphHeight = (width: number): number =>
  Math.round(Math.min(560, Math.max(280, width * 0.62)));

export const localGraphPad = 40;

export function stretchPoints(
  nodes: readonly { x: number; y: number }[],
  width: number,
  height: number,
): { x: number; y: number }[] {
  const xs = nodes.map((n) => n.x);
  const ys = nodes.map((n) => n.y);
  const spanX = Math.max(Math.max(...xs) - Math.min(...xs), 1);
  const spanY = Math.max(Math.max(...ys) - Math.min(...ys), 1);
  const stretch = Math.min(2.5, Math.max(1, width / height / (spanX / spanY)));
  return nodes.map((n) => ({ x: n.x * stretch, y: n.y }));
}

export interface View {
  scale: number;
  dx: number;
  dy: number;
}

export function bounds(points: Iterable<{ x: number; y: number }>): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
} {
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }
  return { minX, minY, maxX, maxY };
}

export function fitView(
  points: readonly { x: number; y: number }[],
  width: number,
  height: number,
  pad: number,
): View {
  if (points.length === 0) return { scale: 1, dx: width / 2, dy: height / 2 };
  const { minX, minY, maxX, maxY } = bounds(points);
  const spanX = Math.max(maxX - minX, 1);
  const spanY = Math.max(maxY - minY, 1);
  const scale = Math.min((width - 2 * pad) / spanX, (height - 2 * pad) / spanY, 4);
  return {
    scale,
    dx: width / 2 - ((minX + maxX) / 2) * scale,
    dy: height / 2 - ((minY + maxY) / 2) * scale,
  };
}

export function prepareCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
): CanvasRenderingContext2D | null {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

export function haloText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  ground: string,
  fill: string,
) {
  ctx.lineWidth = 3;
  ctx.strokeStyle = ground;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

export function hitTest(
  points: readonly { x: number; y: number }[],
  view: View,
  px: number,
  py: number,
  slop: number,
  include: (i: number) => boolean = () => true,
): number {
  let best = -1;
  let bestDistance = slop * slop;
  for (let i = 0; i < points.length; i++) {
    if (!include(i)) continue;
    const sx = points[i].x * view.scale + view.dx - px;
    const sy = points[i].y * view.scale + view.dy - py;
    const d = sx * sx + sy * sy;
    if (d <= bestDistance) {
      best = i;
      bestDistance = d;
    }
  }
  return best;
}

export const clip = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

export function pressAction(event: { pointerType: string; button: number }): "open" | "tab" | null {
  if (event.pointerType !== "mouse" || event.button === 0) return "open";
  return event.button === 1 ? "tab" : null;
}

export function openPage(url: string, newTab: boolean) {
  if (newTab) window.open(url, "_blank", "noopener");
  else window.location.assign(url);
}
