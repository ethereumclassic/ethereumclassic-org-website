// An off locale builds no pages and its addresses 302 to English, so browsers do not keep the
// redirect. After a change here update that language's rules in public/_redirects.

export type Direction = "ltr" | "rtl";

export interface Locale {
  code: string;
  name: string;
  dir: Direction;
  hreflang: string;
  enabled: boolean;
}

export const defaultLocale = "en";

export const locales: readonly Locale[] = [
  { code: "en", name: "English", dir: "ltr", hreflang: "en", enabled: true },
  { code: "zh", name: "中文", dir: "ltr", hreflang: "zh-Hans", enabled: true },
  { code: "ar", name: "العربية", dir: "rtl", hreflang: "ar", enabled: true },
  { code: "de", name: "Deutsch", dir: "ltr", hreflang: "de", enabled: true },
  { code: "es", name: "Español", dir: "ltr", hreflang: "es", enabled: true },
  { code: "el", name: "Ελληνικά", dir: "ltr", hreflang: "el", enabled: true },
  { code: "fr", name: "Français", dir: "ltr", hreflang: "fr", enabled: true },
  { code: "he", name: "עברית", dir: "rtl", hreflang: "he", enabled: true },
  { code: "hi", name: "हिन्दी", dir: "ltr", hreflang: "hi", enabled: true },
  { code: "hr", name: "Hrvatski", dir: "ltr", hreflang: "hr", enabled: true },
  { code: "it", name: "Italiano", dir: "ltr", hreflang: "it", enabled: true },
  { code: "ja", name: "日本語", dir: "ltr", hreflang: "ja", enabled: true },
  { code: "ko", name: "한국어", dir: "ltr", hreflang: "ko", enabled: true },
  {
    code: "ms",
    name: "Bahasa Melayu",
    dir: "ltr",
    hreflang: "ms",
    enabled: true,
  },
  { code: "nl", name: "Nederlands", dir: "ltr", hreflang: "nl", enabled: true },
  { code: "pt", name: "Português", dir: "ltr", hreflang: "pt", enabled: false },
  { code: "ru", name: "Русский", dir: "ltr", hreflang: "ru", enabled: true },
  { code: "th", name: "ไทย", dir: "ltr", hreflang: "th", enabled: true },
  { code: "tr", name: "Türkçe", dir: "ltr", hreflang: "tr", enabled: false },
  {
    code: "vi",
    name: "Tiếng Việt",
    dir: "ltr",
    hreflang: "vi",
    enabled: false,
  },
  { code: "zh-yue", name: "粵語", dir: "ltr", hreflang: "zh-HK", enabled: false },
];

// NEOCLASSIC_LOCALES=en,ja,he narrows the enabled locales for a quicker dev server or build.
// English always stays. Islands read this file in the browser, where there is no process.
const only = (typeof process === "undefined" ? undefined : process.env.NEOCLASSIC_LOCALES)
  ?.split(",")
  .map((code) => code.trim())
  .filter(Boolean);

export const enabledLocales = locales.filter(
  (locale) =>
    locale.enabled &&
    (!only?.length || locale.code === defaultLocale || only.includes(locale.code)),
);

export const offLocales = locales.filter((locale) => !locale.enabled);

export const answeredLocales = [...enabledLocales, ...offLocales];

export function getLocale(code: string | undefined): Locale {
  return (
    locales.find((locale) => locale.code === code) ??
    (locales.find((locale) => locale.code === defaultLocale) as Locale)
  );
}

/**
 * Intl and localeCompare need BCP 47 tags, and Intl rejects the URL code zh-yue, so pass the
 * hreflang.
 */
export function intlLocale(code: string): string {
  return locales.find((locale) => locale.code === code)?.hreflang ?? code;
}

const collators = new Map<string, Intl.Collator>();

/**
 * One collator per locale, since localeCompare with a locale sets up collation on every call and
 * the build sorts titles tens of millions of times.
 */
export function collate(code: string): (a: string, b: string) => number {
  let collator = collators.get(code);
  if (!collator) {
    collator = new Intl.Collator(intlLocale(code));
    collators.set(code, collator);
  }
  return collator.compare;
}
