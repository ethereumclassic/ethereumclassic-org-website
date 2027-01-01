import { resolve } from "node:path";
import { readLock } from "../../../scripts/i18n/lock";
import { pageStatus, readEnglish, stringStatus } from "../../../scripts/i18n/status";
import { contentRoot } from "../../content-root";
import { getIndex } from "../../graph/index-scan";
import { defaultLocale, enabledLocales, type Locale, locales } from "../../i18n/locales";
import { localizePath } from "../../i18n/paths";
import { entityRoute, recordRoute, servedForm } from "../../legacy/routes";

export const pageKinds = [
  { id: "hub", label: "Hubs" },
  { id: "essay", label: "Essays" },
  { id: "guide", label: "Guides" },
  { id: "concept", label: "Concepts" },
  { id: "faq", label: "FAQs" },
  { id: "fork", label: "Forks" },
  { id: "network", label: "Networks" },
  { id: "event", label: "Events" },
  { id: "project", label: "Projects" },
  { id: "ecip", label: "ECIPs" },
  { id: "org", label: "Organizations" },
  { id: "person", label: "People" },
  { id: "post", label: "Blog" },
] as const;

export interface Tally {
  done: number;
  behind: number;
  total: number;
}

export interface OpenPage {
  title: string;
  href: string;
  words: number;
  missing: LocaleLink[];
  behind: LocaleLink[];
}
export interface LocaleLink {
  code: string;
  href?: string;
}

export interface TranslationProgress {
  languages: { locale: Locale; words: Tally; strings: Tally; kinds: Record<string, Tally> }[];
  kinds: { id: string; label: string; total: number; words: number; open: OpenPage[] }[];
}

const none = (): Tally => ({ done: 0, behind: 0, total: 0 });
const add = (tally: Tally, state: "done" | "behind" | "missing", by = 1) => {
  tally.total += by;
  if (state !== "missing") tally.done += by;
  if (state === "behind") tally.behind += by;
};

export async function translationProgress(cwd = process.cwd()): Promise<TranslationProgress> {
  const root = resolve(cwd, contentRoot());
  const index = await getIndex();
  const english = await readEnglish({ cwd, root, index });
  const served = new Set(enabledLocales.map((l) => l.code));
  const translated = locales.filter((l) => l.enabled && l.code !== defaultLocale);
  const reports = await Promise.all(
    translated.map(async (locale) => {
      const lock = await readLock(cwd, locale.code);
      return {
        locale,
        pages: (await pageStatus({ cwd, root, english, locale: locale.code, lock })).pages,
        strings: stringStatus(locale.code, lock).strings,
      };
    }),
  );

  const kinds = pageKinds.map((k) => ({ ...k, total: 0, words: 0, open: [] as OpenPage[] }));
  const languages = reports.map(({ locale, strings }) => {
    const tally = none();
    for (const s of strings)
      add(tally, s.state === "missing" ? "missing" : s.state === "stale" ? "behind" : "done");
    return {
      locale,
      words: none(),
      strings: tally,
      kinds: Object.fromEntries(pageKinds.map((k) => [k.id, none()])) as Record<string, Tally>,
    };
  });

  english.pages.forEach(({ source, words }, i) => {
    const kind = kinds.find((k) => k.id === source.type);
    if (!kind) return;
    kind.total++;
    kind.words += words;
    const route = source.type === "post" ? recordRoute("post", source.id) : entityRoute(source.id);
    const path = servedForm(route ?? "/");
    const open: OpenPage = {
      title:
        (source.type === "post"
          ? index.records.get(`post/${source.id}`)
          : index.entries.get(source.id)
        )?.titles[defaultLocale] ?? source.id,
      href: path,
      words,
      missing: [],
      behind: [],
    };
    reports.forEach(({ locale, pages }, l) => {
      const page = pages[i];
      const language = languages[l];
      if (!page || !language) return;
      const state =
        page.state === "missing"
          ? "missing"
          : page.state === "fresh" || (page.state === "human" && !page.humanStale)
            ? "done"
            : "behind";
      add(language.words, state, words);
      const tally = language.kinds[kind.id];
      if (tally) add(tally, state);
      if (state !== "done")
        open[state].push({
          code: locale.code,
          ...(served.has(locale.code) ? { href: localizePath(path, locale.code) } : {}),
        });
    });
    if (open.missing.length || open.behind.length) kind.open.push(open);
  });
  for (const kind of kinds) kind.open.sort((a, b) => a.title.localeCompare(b.title));
  return { languages, kinds };
}
