import type { ContentIndex } from "../graph/index-scan";
import { defaultLocale } from "../i18n/locales";
import { localizePath } from "../i18n/paths";
import { mapOutsideCode } from "./wikilink-syntax";

export interface PlainLinkResult {
  markdown: string;
  targets: string[];
}

const path = "/(?!/)";
const inline = new RegExp(`(\\]\\(\\s*<?)(${path}[^\\s)>"']*)`, "g");
const html = new RegExp(`(\\bhref\\s*=\\s*["'])(${path}[^"']*)`, "gi");
const definition = new RegExp(`^( {0,3}\\[[^\\]]+\\]:\\s*<?)(${path}[^\\s>]*)`);

function targetOf(
  path: string,
  index: ContentIndex,
): { key: string; locales: string[] } | undefined {
  const [, kind, slug] = path.match(/^\/(blog|videos)\/([^/?#]+)/) ?? [];
  if (kind && slug) {
    const record = index.records.get(`${kind === "blog" ? "post" : "video"}/${slug}`);
    return record ? { key: `${kind}/${slug}`, locales: record.locales } : undefined;
  }
  const id = path.match(/^\/([^/?#]+)\/?(?:[?#]|$)/)?.[1];
  const entry = id ? index.entries.get(id) : undefined;
  return entry ? { key: `wiki/${entry.id}`, locales: entry.locales } : undefined;
}

export function localisePlainLinks(
  markdown: string,
  options: { index: ContentIndex; locale: string },
): PlainLinkResult {
  const { index, locale } = options;
  if (locale === defaultLocale) return { markdown, targets: [] };
  const targets = new Set<string>();
  const swap = (path: string) => {
    const target = targetOf(path, index);
    if (!target) return path;
    const translated = target.locales.includes(locale);
    targets.add(`${target.key}:${translated ? 1 : 0}`);
    return translated ? localizePath(path, locale) : path;
  };
  const out = mapOutsideCode(markdown, (text, _line, start) => {
    let next = text
      .replace(inline, (_m, lead: string, path: string) => `${lead}${swap(path)}`)
      .replace(html, (_m, lead: string, path: string) => `${lead}${swap(path)}`);
    if (start)
      next = next.replace(definition, (_m, lead: string, path: string) => `${lead}${swap(path)}`);
    return next;
  });
  return { markdown: out, targets: [...targets].sort() };
}
