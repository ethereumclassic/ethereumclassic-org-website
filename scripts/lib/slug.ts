// Two slug families: the old site's functions, with the same libraries at the same versions so
// legacy anchors match byte for byte, and our lowercase kebab-case ASCII ids.

import kebabCase from "lodash/kebabCase.js";
import slugifyLib from "slugify";
import { idPattern } from "../../src/schemas/entity-types";

const extraLatin: Record<string, string> = {
  ß: "ss",
  ẞ: "SS",
  æ: "ae",
  Æ: "AE",
  ø: "o",
  Ø: "O",
  œ: "oe",
  Œ: "OE",
  ł: "l",
  Ł: "L",
  đ: "d",
  Đ: "D",
  ð: "d",
  Ð: "D",
  þ: "th",
  Þ: "TH",
  ı: "i",
  "’": "'",
  "‘": "'",
  "“": '"',
  "”": '"',
  "–": "-",
  "—": "-",
  "…": "...",
  "×": "x",
};

export function toAscii(text: string): string {
  let out = "";
  for (const char of text.normalize("NFKD")) {
    const mapped = extraLatin[char];
    if (mapped !== undefined) out += mapped;
    else if (/[\u0300-\u036f]/.test(char)) continue;
    else if (char.charCodeAt(0) < 128) out += char;
  }
  return out;
}

export function splitCamel(text: string): string {
  return text.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

export function toId(text: string, maxLength = 64): string {
  const ascii = toAscii(text)
    .replace(/&/g, " and ")
    .replace(/\+/g, " plus ")
    .replace(/(\w)['`](\w)/g, "$1$2")
    .toLowerCase();
  const id = ascii
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
  return truncateId(id, maxLength);
}

export function truncateId(id: string, max: number): string {
  if (id.length <= max) return id;
  const cut = id.slice(0, max + 1);
  const at = cut.lastIndexOf("-");
  return (at > 8 ? cut.slice(0, at) : id.slice(0, max)).replace(/-+$/, "");
}

export function isValidId(id: string): boolean {
  return idPattern.test(id);
}

export function claimId(base: string, taken: Set<string>): string {
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  taken.add(id);
  return id;
}

export function datedId(date: string, title: string, fallback = "item"): string {
  const slug = toId(title, 72) || fallback;
  return `${date}-${slug}`;
}

export function legacyUrlSafe(text: string): string {
  return encodeURI(kebabCase(text.toLocaleLowerCase()));
}

export function legacyQuestionSlug(question: string): string {
  return slugifyLib(question, { lower: true, strict: true });
}

export function legacyCollectionSlug(item: {
  title?: unknown;
  date?: unknown;
  uploaded?: unknown;
}): string {
  const date = item.uploaded ?? item.date;
  const prefix = date ? `${new Date(String(date)).toISOString().split("T")[0]}-` : "";
  return `${prefix}${legacyUrlSafe(String(item.title ?? ""))}`;
}

export function nameKey(name: string): string {
  return toAscii(name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/** Netlify 301s a mixed-case path to lowercase, so the slug is lowercased. */
export function oldPostSlug(folder: string): string {
  return folder
    .toLowerCase()
    .replace(/\s*-\s*/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-");
}
