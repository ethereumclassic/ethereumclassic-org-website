import { collect } from "./collect";
import committed from "./snapshot.json";
import { type LiveDoc, parseLiveDoc } from "./types";

export function committedSnapshot(): LiveDoc {
  const doc = parseLiveDoc(committed);
  if (!doc) throw new Error("src/live/snapshot.json is not a live document");
  const figures = Object.fromEntries(
    Object.entries(doc.figures).map(([key, { change: _, ...figure }]) => [
      key,
      { ...figure, stale: true as const },
    ]),
  );
  const out: LiveDoc = { ...doc, figures };
  if (doc.rpcs) out.rpcs = { ...doc.rpcs, stale: true };
  if (doc.pools) out.pools = { ...doc.pools, stale: true };
  return out;
}

const memo = globalThis as typeof globalThis & {
  __neoclassicLiveSnapshot?: Promise<LiveDoc>;
  __liveRefreshAt?: number;
};

export function buildSnapshot(refresh = false): Promise<LiveDoc> {
  const previous = memo.__neoclassicLiveSnapshot;
  if (refresh && Date.now() >= (memo.__liveRefreshAt ?? 0)) {
    memo.__liveRefreshAt = Date.now() + 60_000;
    delete memo.__neoclassicLiveSnapshot;
  }
  memo.__neoclassicLiveSnapshot ??= (async () => {
    const fallback = committedSnapshot();
    if (process.env.NEOCLASSIC_LIVE_OFFLINE) return fallback;
    try {
      return await collect({ previous: previous ? await previous : parseLiveDoc(committed) });
    } catch {
      return fallback;
    }
  })();
  return memo.__neoclassicLiveSnapshot;
}
