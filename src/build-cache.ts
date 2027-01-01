export type CacheMode = "on" | "off" | "clear";

export function cacheMode(env: Record<string, string | undefined> = process.env): CacheMode {
  const value = env.NEOCLASSIC_CACHE;
  return value === "off" || value === "clear" ? value : "on";
}
