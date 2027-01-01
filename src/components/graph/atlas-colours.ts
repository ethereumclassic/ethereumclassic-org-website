import type { NodeDisplayData } from "sigma/types";
import { haloText, readPalette } from "./draw";

export const kindOrder = [
  "hub",
  "project",
  "org",
  "person",
  "fork",
  "ecip",
  "concept",
  "network",
  "event",
  "faq",
  "guide",
  "essay",
  "disambiguation",
  "post",
  "video",
];

export const kindHue: Record<string, number> = {
  hub: 145,
  project: 170,
  org: 215,
  person: 250,
  network: 120,
  fork: 75,
  ecip: 55,
  concept: 290,
  faq: 320,
  guide: 190,
  essay: 275,
  event: 30,
  post: 100,
  video: 355,
};

export const dotSize = { base: 1.5, scale: 0.8, max: 9 };
export const edgeLook = { alpha: 0.3, faded: 0.1, size: 0.6, lit: 1.2 };
export const fadedAlpha = 0.14;

export const forcedLabels = 40;

export interface Colours {
  kind: Map<string, string>;
  stub: Map<string, string>;
  faded: Map<string, string>;
  accent: string;
  ink: string;
  edge: string;
  edgeFaded: string;
  edgeLit: string;
  label: string;
  head: string;
  ground: string;
  font: string;
  ring: number;
}

let mixer: CanvasRenderingContext2D | null = null;

/**
 * Sigma blends translucent colours as if premultiplied, washing them to white on the dark ground,
 * so every colour is mixed into opaque rgb() in advance.
 */
export function opaque(css: string, under: string, alpha = 1): string {
  if (!mixer) {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    mixer = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!mixer) return "rgb(128,128,128)";
  mixer.globalAlpha = 1;
  mixer.fillStyle = under;
  mixer.fillRect(0, 0, 1, 1);
  mixer.globalAlpha = alpha;
  mixer.fillStyle = css;
  mixer.fillRect(0, 0, 1, 1);
  const [r, g, b] = mixer.getImageData(0, 0, 1, 1).data;
  return `rgb(${r},${g},${b})`;
}

export function readColours(element: HTMLElement): Colours {
  const p = readPalette(element);
  const style = getComputedStyle(element);
  const head = style.getPropertyValue("--head").trim() || p.fg;
  const kind = new Map<string, string>();
  const stub = new Map<string, string>();
  const faded = new Map<string, string>();
  const [r, g, b] = (opaque(p.bg, p.bg).match(/\d+/g) ?? []).map(Number);
  const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
  for (const k of kindOrder) {
    const hue = kindHue[k];
    const c =
      hue === undefined
        ? opaque(p.node, p.bg)
        : opaque(`oklch(${dark ? 0.74 : 0.56} ${dark ? 0.08 : 0.09} ${hue})`, p.bg);
    kind.set(k, c);
    stub.set(k, opaque(c, p.bg, 0.5));
    faded.set(k, opaque(c, p.bg, fadedAlpha));
  }
  return {
    kind,
    stub,
    faded,
    accent: opaque(p.fg, p.bg),
    ink: opaque(head, p.bg, 0.86),
    edge: opaque(p.fg, p.bg, edgeLook.alpha),
    edgeFaded: opaque(p.fg, p.bg, edgeLook.faded),
    edgeLit: opaque(p.fg, p.bg),
    label: p.muted,
    head,
    ground: p.bg,
    font: style.fontFamily || "system-ui, sans-serif",
    ring: p.strong,
  };
}

export function drawLabel(
  ctx: CanvasRenderingContext2D,
  d: Partial<NodeDisplayData> & { x: number; y: number; size: number; label: string | null },
  colours: Colours,
  hover: boolean,
) {
  if (hover && d.highlighted) {
    ctx.strokeStyle = colours.accent;
    ctx.lineWidth = colours.ring;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.size + 3, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (!d.label) return;
  ctx.font = `${hover ? 600 : 400} 12px ${colours.font}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  const x = d.x + d.size + (d.highlighted ? 7 : 4);
  haloText(
    ctx,
    d.label,
    x,
    d.y,
    colours.ground,
    hover || d.forceLabel ? colours.head : colours.label,
  );
}
