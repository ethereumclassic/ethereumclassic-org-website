import { labPath } from "./paths";

export const KNOBS_KEY = "etc-knobs";

export const KNOBS_PATH = labPath("knobs");

export type KnobFile = "tokens.css" | "global.css";
export type KnobScope = "root" | "light";
export type KnobTheme = "both" | "dark" | "light";
export type KnobKind = "colour" | "length" | "number" | "text";

export interface Knob {
  key: string;
  name: string;
  value: string;
  file: KnobFile;
  scope: KnobScope;
  theme: KnobTheme;
  media?: string;
  except: string[];
  group: string;
  kind: KnobKind;
}

export interface KnobStore {
  values: Record<string, string>;
  css: string;
  everywhere: boolean;
}

export const knobGroups = [
  "Dark Palette",
  "Light Palette",
  "Other Colours",
  "Theme Knobs",
  "Type",
  "Spacing",
  "Lines, Corners and Opacity",
  "Containers",
  "Other",
] as const;

function groupOf(name: string): string {
  if (name.startsWith("--dark-")) return "Dark Palette";
  if (name.startsWith("--light-")) return "Light Palette";
  if (/^--(white|black|code-|icon-plate|shadow|h1$|statue|graph)/.test(name))
    return "Other Colours";
  if (name.startsWith("--theme-")) return "Theme Knobs";
  if (/^--(text-(?!decoration)|tracking-|leading-|serif$|sans$|mono$|wordmark$)/.test(name))
    return "Type";
  if (/^--(spacing-|gutter$|band$|edge$)/.test(name)) return "Spacing";
  if (/^--(radius-|border-|default-border|outline-|text-decoration|opacity-)/.test(name))
    return "Lines, Corners and Opacity";
  if (name.startsWith("--container-")) return "Containers";
  return "Other";
}

const colourValue = /^(#[0-9a-f]{3,8}|oklch\([^()]*\))$/i;
const lengthValue = /^(-?\d*\.?\d+)(px|rem|em|%|vw|vh|ms)$/;
const numberValue = /^-?\d*\.?\d+$/;

export function kindOf(value: string): KnobKind {
  if (colourValue.test(value)) return "colour";
  if (lengthValue.test(value)) return "length";
  if (numberValue.test(value)) return "number";
  return "text";
}

interface Declaration {
  name: string;
  value: string;
  blocks: string[];
}

export function declarations(css: string): Declaration[] {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: Declaration[] = [];
  const stack: string[] = [];
  let buffer = "";
  let parens = 0;
  let quote = "";
  const flush = () => {
    const m = /^\s*(--[\w-]+(?:-\*)?)\s*:\s*([\s\S]*?)\s*$/.exec(buffer);
    if (m?.[1] && m[2] !== undefined)
      out.push({ name: m[1], value: m[2].replace(/\s+/g, " "), blocks: [...stack] });
    buffer = "";
  };
  for (const c of src) {
    if (quote) {
      buffer += c;
      if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    if (c === "(") parens++;
    if (c === ")") parens--;
    if (parens > 0) {
      buffer += c;
      continue;
    }
    if (c === "{") {
      stack.push(buffer.trim().replace(/\s+/g, " "));
      buffer = "";
    } else if (c === "}") {
      flush();
      stack.pop();
    } else if (c === ";") flush();
    else buffer += c;
  }
  return out;
}

const lightSelector = ':root[data-theme="light"]';

function placeOf(blocks: string[]): { scope: KnobScope; media?: string } | undefined {
  const [first, second, third] = blocks;
  if (third !== undefined) return undefined;
  if (second === undefined) {
    if (first === ":root" || first === "@theme static") return { scope: "root" };
    if (first === lightSelector) return { scope: "light" };
    return undefined;
  }
  const media = /^@media\s+(.+)$/.exec(first ?? "")?.[1];
  if (media && second === ":root") return { scope: "root", media };
  return undefined;
}

export function parseKnobs(files: { tokens: string; global: string }): Knob[] {
  const found: Omit<Knob, "except" | "theme">[] = [];
  const read = (file: KnobFile, css: string) => {
    for (const d of declarations(css)) {
      const place = placeOf(d.blocks);
      if (!place) continue;
      if (d.name.includes("*") || d.value === "initial" || d.name.startsWith("--breakpoint-"))
        continue;
      const bare = d.name.slice(2);
      if (d.value === `var(--dark-${bare})` || d.value === `var(--light-${bare})`) continue;
      const media = place.media;
      found.push({
        key: `${place.scope}${media ? `@${media}` : ""}:${d.name}`,
        name: d.name,
        value: d.value,
        file,
        scope: place.scope,
        media,
        group: groupOf(d.name),
        kind: kindOf(d.value),
      });
    }
  };
  read("global.css", files.global);
  read("tokens.css", files.tokens);
  const lightNames = new Set(found.filter((k) => k.scope === "light").map((k) => k.name));
  const knobs: Knob[] = found.map((k) => {
    const later = found.filter((o) => o.scope === k.scope && o.name === k.name && o.media);
    const at = k.media ? later.findIndex((o) => o.key === k.key) : -1;
    const except = (k.media ? later.slice(at + 1) : later).flatMap((o) =>
      o.media ? [o.media] : [],
    );
    const theme: KnobTheme =
      k.scope === "light" || k.name.startsWith("--light-")
        ? "light"
        : k.name.startsWith("--dark-") || lightNames.has(k.name)
          ? "dark"
          : "both";
    return { ...k, except, theme };
  });
  const seen = new Set<string>();
  return knobs.filter((k) => !seen.has(k.key) && seen.add(k.key));
}

/**
 * Overrides repeat :root in their selectors so they beat tokens.css whatever order the stylesheets
 * load in.
 */
function selectorOf(knob: Knob, lightNames: Set<string>): string {
  if (knob.scope === "light") return `:root:root${lightSelector.slice(5)}`;
  if (lightNames.has(knob.name)) return ':root:root:not([data-theme="light"])';
  return ":root:root";
}

export function overrideCss(knobs: Knob[], values: Record<string, string>): string {
  const lightNames = new Set(knobs.filter((k) => k.scope === "light").map((k) => k.name));
  const rules: string[] = [];
  for (const knob of knobs) {
    const value = values[knob.key];
    if (value === undefined || value === knob.value) continue;
    const rule = `${selectorOf(knob, lightNames)}{${knob.name}:${value}}`;
    const conditions = [
      ...(knob.media ? [knob.media] : []),
      ...knob.except.map((m) => `(not ${m})`),
    ];
    rules.push(conditions.length ? `@media ${conditions.join(" and ")}{${rule}}` : rule);
  }
  return rules.join("\n");
}

export function exportCss(knobs: Knob[], values: Record<string, string>): string {
  const blocks = new Map<string, string[]>();
  for (const knob of knobs) {
    const value = values[knob.key];
    if (value === undefined || value === knob.value) continue;
    const block =
      knob.file === "global.css"
        ? "/* global.css */\n@theme static {"
        : knob.scope === "light"
          ? `/* tokens.css */\n${lightSelector} {`
          : knob.media
            ? `/* tokens.css */\n@media ${knob.media} {\n  :root {`
            : "/* tokens.css */\n:root {";
    const indent = knob.media ? "    " : "  ";
    blocks.set(block, [...(blocks.get(block) ?? []), `${indent}${knob.name}: ${value};`]);
  }
  return [...blocks]
    .map(
      ([open, lines]) =>
        `${open}\n${lines.join("\n")}\n${open.includes("@media") ? "  }\n}" : "}"}`,
    )
    .join("\n\n");
}

export const knobsScript = `try{var k=JSON.parse(localStorage.getItem("${KNOBS_KEY}")||"null");if(k&&k.css&&(k.everywhere||location.pathname.indexOf("${KNOBS_PATH.slice(0, -1)}")===0)){var s=document.createElement("style");s.id="knob-overrides";s.textContent=k.css;document.head.appendChild(s)}}catch(e){}`;

export interface Oklch {
  /** Lightness, 0 to 100. */
  l: number;
  c: number;
  h: number;
  /** Alpha, 0 to 1. */
  a: number;
}

const unit = (s: string, scale: number) =>
  s.endsWith("%") ? Number.parseFloat(s) / 100 : Number.parseFloat(s) / scale;

export function toOklch(value: string): Oklch | undefined {
  const v = value.trim();
  const ok =
    /^oklch\(\s*([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+|none)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)$/i.exec(
      v,
    );
  if (ok) {
    const [, l = "0", c = "0", h = "0", a] = ok;
    return {
      l: l.endsWith("%") ? Number.parseFloat(l) : Number.parseFloat(l) * 100,
      c: c.endsWith("%") ? (Number.parseFloat(c) / 100) * 0.4 : Number.parseFloat(c),
      h: h === "none" ? 0 : Number.parseFloat(h),
      a: a === undefined ? 1 : unit(a, 1),
    };
  }
  const hex = /^#([0-9a-f]{3,8})$/i.exec(v)?.[1];
  if (!hex || ![3, 4, 6, 8].includes(hex.length)) return undefined;
  const full = hex.length <= 4 ? [...hex].map((d) => d + d).join("") : hex;
  const byte = (i: number) => Number.parseInt(full.slice(i * 2, i * 2 + 2), 16) / 255;
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = [lin(byte(0)), lin(byte(1)), lin(byte(2))];
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.hypot(A, B);
  const H = C < 1e-4 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
  return { l: L * 100, c: C, h: H, a: full.length === 8 ? byte(3) : 1 };
}

const round = (n: number, places: number) => Number(n.toFixed(places));

export function formatOklch({ l, c, h, a }: Oklch): string {
  const alpha = a < 1 ? ` / ${round(a, 2)}` : "";
  return `oklch(${round(l, 1)}% ${round(c, 3)} ${round(h, 1)}${alpha})`;
}

export function lengthOf(value: string): { n: number; unit: string } | undefined {
  const m = lengthValue.exec(value) ?? (numberValue.test(value) ? [value, value, ""] : null);
  if (!m) return undefined;
  return { n: Number.parseFloat(m[1] ?? "0"), unit: m[2] ?? "" };
}

export function factorOf(
  value: string,
): { n: number; base: string; write: (n: number) => string } | undefined {
  const m =
    /^calc\(\s*var\((--[\w-]+)\)\s*\*\s*(\d*\.?\d+)(\s*(?:[*/]\s*[^()]+|\*\s*var\(--[\w-]+\))*)\s*\)$/.exec(
      value.trim(),
    );
  if (!m) return undefined;
  const [, base = "", n = "1", rest = ""] = m;
  return {
    n: Number.parseFloat(n),
    base,
    write: (next) => `calc(var(${base}) * ${Number(next.toFixed(3))}${rest})`,
  };
}

export function factorRange(n: number): { min: number; max: number; step: number } {
  return { min: 0, max: Math.max(12, Math.ceil(n * 2)), step: n % 1 === 0 && n >= 2 ? 0.25 : 0.05 };
}

export function sliderRange(defaultValue: string): { min: number; max: number; step: number } {
  const d = lengthOf(defaultValue) ?? { n: 1, unit: "" };
  const base = Math.abs(d.n);
  const floor: Record<string, number> = {
    px: 64,
    rem: 4,
    em: 2,
    "%": 100,
    vw: 20,
    vh: 20,
    ms: 1000,
    "": 3,
  };
  const step: Record<string, number> = {
    px: 0.5,
    rem: 0.0625,
    em: 0.01,
    "%": 1,
    vw: 0.1,
    vh: 0.1,
    ms: 10,
    "": 0.01,
  };
  const max = d.unit === "%" ? 100 : Math.max(floor[d.unit] ?? 4, base * 4);
  return { min: d.n < 0 ? -max : 0, max, step: step[d.unit] ?? 0.01 };
}
