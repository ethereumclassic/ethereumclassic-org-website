import { defaultLocale, enabledLocales } from "./locales";

export function unlocalizePath(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && first !== defaultLocale && enabledLocales.some((l) => l.code === first)) {
    return `/${rest.join("/")}`;
  }
  return pathname;
}

export function localeOfPath(pathname: string): string {
  const first = pathname.split("/")[1];
  return first && first !== defaultLocale && enabledLocales.some((l) => l.code === first)
    ? first
    : defaultLocale;
}

export function localizePath(pathname: string, code: string): string {
  const path = unlocalizePath(pathname);
  return code === defaultLocale ? path : `/${code}${path}`;
}

export const englishOnlyPaths: ReadonlySet<string> = new Set(["/legal/"]);

export function isEnglishOnly(pathname: string): boolean {
  const path = unlocalizePath(pathname);
  return englishOnlyPaths.has(path.endsWith("/") ? path : `${path}/`);
}

export function showsEnglish({
  locale,
  fallback = false,
  pathname,
  landing = false,
}: {
  locale: string;
  fallback?: boolean;
  pathname: string;
  landing?: boolean;
}): boolean {
  return locale !== defaultLocale && !landing && (fallback || isEnglishOnly(pathname));
}
