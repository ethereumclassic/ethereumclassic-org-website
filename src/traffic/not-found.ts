// The path sits in the Blobs key, so a write never reads first (no race) and a day is counted from
// one listing.

export const NOT_FOUND_STORE = "not-found";

/** With the day, stamp and separators this keeps a key well under Blobs' 600-byte limit. */
export const MAX_ENCODED_PATH = 400;

/**
 * Cut at a whole character after encoding so the key always decodes. A lone surrogate, which
 * encodeURIComponent refuses, becomes U+FFFD.
 */
export function encodedPathKey(path: string): string {
  let out = "";
  for (const char of path) {
    let piece: string;
    try {
      piece = encodeURIComponent(char);
    } catch {
      piece = encodeURIComponent("�");
    }
    if (out.length + piece.length > MAX_ENCODED_PATH) break;
    out += piece;
  }
  return out;
}

export interface WriteStore {
  set(key: string, value: string): Promise<unknown>;
}

export interface ListStore {
  list(options: { prefix: string }): Promise<{ blobs: { key: string }[] }>;
}

export async function recordNotFound(
  store: WriteStore,
  path: string,
  now = new Date(),
): Promise<void> {
  const day = now.toISOString().slice(0, 10);
  const stamp = now.toISOString().slice(11, 23).replace(/[:.]/g, "");
  const random = Math.random().toString(36).slice(2, 8);
  const key = `${day}/${encodedPathKey(path)}/${stamp}-${random}`;
  await store.set(key, "");
}

export async function notFoundCounts(
  store: ListStore,
  day: string,
): Promise<{ path: string; count: number }[]> {
  const { blobs } = await store.list({ prefix: `${day}/` });
  const counts = new Map<string, number>();
  for (const { key } of blobs) {
    const encoded = key.slice(day.length + 1, key.lastIndexOf("/"));
    let path: string;
    try {
      path = decodeURIComponent(encoded);
    } catch {
      continue;
    }
    counts.set(path, (counts.get(path) ?? 0) + 1);
  }
  return [...counts]
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count || a.path.localeCompare(b.path));
}
