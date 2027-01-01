import { z } from "astro/zod";
import { isoDate, url } from "../../src/schemas/fields";

export const feedItem = z
  .object({
    source: z.string().min(1),
    target: z.enum(["news", "videos"]),
    // Titles and addresses go to a model, which is paid by length.
    title: z.string().min(1).max(500),
    url: url.pipe(z.string().max(1000)),
    date: isoDate,
    publisher: z.string().optional(),
    channel: z.string().optional(),
    youtube: z.string().optional(),
    language: z.string().optional(),
    summary: z.string().optional(),
    about: z.array(z.string()).default([]),
  })
  .strict();

export type FeedItem = z.output<typeof feedItem>;
export type FeedItemInput = z.input<typeof feedItem>;

const scripts: [RegExp, string][] = [
  [/[぀-ヿ]/, "ja"],
  [/[가-힯]/, "ko"],
  [/[一-鿿]/, "zh"],
  [/[Ѐ-ӿ]/, "ru"],
  [/[؀-ۿ]/, "ar"],
  [/[฀-๿]/, "th"],
  [/[֐-׿]/, "he"],
  [/[ऀ-ॿ]/, "hi"],
];

const latinMarkers: [string, Set<string>][] = [
  ["es", new Set(["el", "los", "las", "para", "precio", "según", "del", "una", "con"])],
  ["pt", new Set(["os", "para", "preço", "não", "segundo", "é", "uma", "da"])],
  ["fr", new Set(["le", "les", "des", "pour", "selon", "cours", "est", "une", "du", "et"])],
  ["de", new Set(["der", "die", "das", "und", "für", "ist", "mit", "ein", "eine", "auf"])],
  ["it", new Set(["il", "della", "prezzo", "secondo", "di", "che", "una", "è", "del"])],
  ["nl", new Set(["een", "het", "voor", "prijs", "naar", "van", "en"])],
  ["tr", new Set(["ve", "bir", "için", "fiyat", "fiyatı", "ile", "bu"])],
];

export function detectLanguage(text: string): string | undefined {
  for (const [pattern, code] of scripts) {
    const count = (text.match(new RegExp(pattern.source, "g")) ?? []).length;
    if (count >= 2) return code;
  }
  const words = new Set(text.toLowerCase().match(/[\p{L}\p{M}'’]+/gu) ?? []);
  let best: { code: string; hits: number } | undefined;
  for (const [code, markers] of latinMarkers) {
    let hits = 0;
    for (const word of words) if (markers.has(word)) hits++;
    if (hits >= 2 && hits > (best?.hits ?? 0)) best = { code, hits };
  }
  return best?.code;
}
