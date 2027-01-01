import { createHash } from "node:crypto";

export function hash(text: string): string {
  return createHash("sha256").update(text).digest("hex").slice(0, 12);
}

export function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "function") return value.toString();
  return JSON.stringify(value, (_key, v) => (typeof v === "function" ? v.toString() : v)) ?? "";
}

/**
 * One form for function source, since tsx and the dev server print the same function with
 * different spaces and brackets.
 */
const plainSource = (source: string) => source.replace(/\s+/g, "").replace(/^\((\w+)\)=>/, "$1=>");

export const hashValue = (value: unknown) => {
  const text = textOf(value);
  return hash(`${typeof value}:${typeof value === "function" ? plainSource(text) : text}`);
};

const isPlain = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function leaves(tree: unknown, prefix = ""): Map<string, unknown> {
  const out = new Map<string, unknown>();
  if (!isPlain(tree)) {
    if (prefix && tree !== undefined) out.set(prefix, tree);
    return out;
  }
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isPlain(value)) for (const [k, v] of leaves(value, path)) out.set(k, v);
    else if (value !== undefined) out.set(path, value);
  }
  return out;
}

export function normalizeBody(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\s+$/, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function bodyParts(body: string): string[] {
  const parts: string[] = [];
  let current: string[] = [];
  let fence: string | undefined;
  for (const line of normalizeBody(body).split("\n")) {
    const open = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (open && open[0] === fence[0] && open.length >= fence.length) fence = undefined;
    } else if (open) fence = open;
    else if (/^##\s/.test(line)) {
      parts.push(current.join("\n").trim());
      current = [];
    }
    current.push(line);
  }
  parts.push(current.join("\n").trim());
  return parts;
}

export interface PageUnits {
  fields: Record<string, string>;
  body?: string;
  parts?: string[];
}

export function pageUnits(
  data: Record<string, unknown>,
  body: string,
  keys: readonly string[],
): PageUnits {
  const fields: Record<string, string> = {};
  for (const key of keys) if (data[key] !== undefined) fields[key] = hashValue(data[key]);
  const text = normalizeBody(body);
  if (!text) return { fields };
  return { fields, body: hash(text), parts: bodyParts(text).map(hash) };
}
