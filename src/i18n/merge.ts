export type DeepPartial<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly unknown[]
    ? T
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

const isPlain = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function merge<T>(base: T, over: unknown, emptyIsMissing = false): T {
  if (!isPlain(base) || !isPlain(over)) return (over ?? base) as T;
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(over)) {
    if (value === undefined || (emptyIsMissing && value === "")) continue;
    out[key] = merge((base as Record<string, unknown>)[key], value, emptyIsMissing);
  }
  return out as T;
}

export function localized<T>(
  base: T,
  overrides: (locale: string) => unknown,
  emptyIsMissing = false,
): (locale: string) => T {
  const cache = new Map<string, T>();
  return (locale) => {
    const hit = cache.get(locale);
    if (hit) return hit;
    const own = overrides(locale);
    const value = isPlain(own) && Object.keys(own).length ? merge(base, own, emptyIsMissing) : base;
    cache.set(locale, value);
    return value;
  };
}
