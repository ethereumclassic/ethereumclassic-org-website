import { cacheMode } from "../build-cache";
import { keyHash } from "../graph/hash";
import { archiveDigest } from "../links/archive-pages";
import { defaultLocale, enabledLocales } from "./locales";

export interface LocaleParams {
  params: { locale: string | undefined };
  props: { locale: string };
}

export function localePaths(): LocaleParams[] {
  return enabledLocales.map((l) => ({
    params: { locale: l.code === defaultLocale ? undefined : l.code },
    props: { locale: l.code },
  }));
}

export async function localeItemPaths<T, P extends Record<string, string>>(
  items: (locale: string) => Promise<T[]> | T[],
  params: (item: T) => P,
  cacheKey?: (item: T, locale: string) => Promise<string> | string,
): Promise<
  {
    params: { locale: string | undefined } & P;
    props: { locale: string; item: T };
    cacheKey?: string;
  }[]
> {
  const out: {
    params: { locale: string | undefined } & P;
    props: { locale: string; item: T };
    cacheKey?: string;
  }[] = [];
  for (const { params: localeParams, props } of localePaths()) {
    for (const item of await items(props.locale)) {
      out.push({
        params: { ...localeParams, ...params(item) },
        props: { locale: props.locale, item },
        // Only builds compare cache keys. The archive records go into every key because each page
        // renders with them (src/middleware.ts).
        ...(cacheKey && cacheMode() !== "off" && !import.meta.env?.DEV
          ? { cacheKey: keyHash([await cacheKey(item, props.locale), await archiveDigest()]) }
          : {}),
      });
    }
  }
  return out;
}

type Keyed = { node: { key: string } };

/**
 * Props carry a reference, not the item: parallel prerendering sends props to worker threads, and
 * items hold functions that cannot be sent, which would force one worker.
 */
export async function localeRefPaths<T extends Keyed, P extends Record<string, string>>(
  items: (locale: string) => Promise<T[]> | T[],
  params: (item: T) => P,
  cacheKey?: (item: T, locale: string) => Promise<string> | string,
): Promise<
  {
    params: { locale: string | undefined } & P;
    props: { locale: string; ref: string };
    cacheKey?: string;
  }[]
> {
  return (await localeItemPaths(items, params, cacheKey)).map(({ props, ...path }) => ({
    ...path,
    props: { locale: props.locale, ref: props.item.node.key },
  }));
}

const byRef = new WeakMap<object, Map<string, Promise<Map<string, unknown>>>>();

export async function itemFor<T extends Keyed>(
  items: (locale: string) => Promise<T[]> | T[],
  locale: string,
  ref: string,
): Promise<T> {
  // The dev server keeps modules across content edits, so it looks up afresh.
  if (import.meta.env?.DEV) {
    const item = (await items(locale)).find((i) => i.node.key === ref);
    if (!item) throw new Error(`no ${locale} item for "${ref}"`);
    return item;
  }
  let locales = byRef.get(items);
  if (!locales) {
    locales = new Map();
    byRef.set(items, locales);
  }
  let found = locales.get(locale);
  if (!found) {
    found = Promise.resolve(items(locale)).then(
      (all) => new Map<string, unknown>(all.map((item) => [item.node.key, item])),
    );
    locales.set(locale, found);
  }
  const item = (await found).get(ref);
  if (!item) throw new Error(`no ${locale} item for "${ref}"`);
  return item as T;
}

export function withOwnText<T extends { fallback: boolean }>(
  items: (locale: string) => Promise<T[]> | T[],
): (locale: string) => Promise<T[]> {
  return async (locale) => (await items(locale)).filter((item) => !item.fallback);
}
