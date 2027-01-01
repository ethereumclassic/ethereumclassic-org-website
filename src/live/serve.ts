import { setTimeout as sleep } from "node:timers/promises";
import { addSample, emptyHistory, historyChanges, parseHistory } from "./change";
import { type CollectOptions, collectWithState } from "./collect";
import { type MempoolTally, parseMempool } from "./mempool";
import { type PoolTally, parseTally } from "./pools";
import { type LiveDoc, parseLiveDoc } from "./types";

export interface DocStore {
  get(key: string, options: { type: "json" }): Promise<unknown>;
  setJSON(key: string, value: unknown): Promise<unknown>;
}

export const STORE_NAME = "live";
export const DOC_KEY = "current";
export const HISTORY_KEY = "history";
export const POOLS_KEY = "pools";
export const MEMPOOL_KEY = "mempool";

export const MAX_AGE_MS = 90 * 60 * 1000;

async function readDoc(store: DocStore): Promise<LiveDoc | undefined> {
  try {
    return parseLiveDoc(await store.get(DOC_KEY, { type: "json" }));
  } catch {
    return undefined;
  }
}

async function withChanges(store: DocStore, doc: LiveDoc, write: boolean): Promise<LiveDoc> {
  let history = emptyHistory();
  try {
    history = parseHistory(await store.get(HISTORY_KEY, { type: "json" }));
    if (write)
      await store.setJSON(HISTORY_KEY, addSample(history, doc.figures, new Date(doc.generatedAt)));
  } catch {
    // Blobs is down, the figures go out without their changes or with the old samples.
  }
  return { ...doc, figures: historyChanges(doc.figures, history) };
}

async function readTally(store: DocStore): Promise<PoolTally | undefined> {
  try {
    return parseTally(await store.get(POOLS_KEY, { type: "json" }));
  } catch {
    return undefined;
  }
}

async function readMempool(store: DocStore): Promise<MempoolTally | undefined> {
  try {
    return parseMempool(await store.get(MEMPOOL_KEY, { type: "json" }));
  } catch {
    return undefined;
  }
}

async function collectStored(
  store: DocStore,
  options: CollectOptions,
  previous: LiveDoc | undefined,
  write: boolean,
): Promise<LiveDoc> {
  const [tally, samples] = await Promise.all([readTally(store), readMempool(store)]);
  const { doc, poolTally, mempool } = await collectWithState({
    ...options,
    previous,
    poolTally: tally,
    mempool: samples,
  });
  if (write && poolTally) await store.setJSON(POOLS_KEY, poolTally).catch(() => undefined);
  if (write && mempool) await store.setJSON(MEMPOOL_KEY, mempool).catch(() => undefined);
  return doc;
}

export async function refresh(store: DocStore, options: CollectOptions = {}): Promise<LiveDoc> {
  const previous = await readDoc(store);
  const doc = await withChanges(store, await collectStored(store, options, previous, true), true);
  await store.setJSON(DOC_KEY, doc);
  return doc;
}

export interface ServeOptions extends CollectOptions {
  /** Only production writes, so a deploy preview never changes what the live site serves. */
  write: boolean;
  deadlineMs?: number;
  waitUntil?: (promise: Promise<unknown>) => void;
}

export const SERVE_DEADLINE_MS = 4000;

export const CACHE_HEADERS = {
  "cache-control": "public, max-age=60",
  "netlify-cdn-cache-control": "public, durable, s-maxage=600, stale-while-revalidate=600",
};

export async function serve(store: DocStore, options: ServeOptions): Promise<Response> {
  const now = options.now ?? (() => new Date());
  let doc = await readDoc(store);
  const age = doc ? now().getTime() - Date.parse(doc.generatedAt) : Number.POSITIVE_INFINITY;
  if (!doc || age > MAX_AGE_MS) {
    const old = doc;
    const fresh = (async () => {
      const next = await withChanges(
        store,
        await collectStored(store, options, old, options.write),
        options.write,
      );
      if (options.write) await store.setJSON(DOC_KEY, next).catch(() => undefined);
      return next;
    })().catch(() => undefined);
    if (old) {
      options.waitUntil?.(fresh);
      const stop = new AbortController();
      const deadline = sleep(options.deadlineMs ?? SERVE_DEADLINE_MS, undefined, {
        signal: stop.signal,
      }).catch(() => undefined);
      doc = (await Promise.race([fresh, deadline])) ?? old;
      stop.abort();
    } else doc = await fresh;
  }
  if (!doc)
    return new Response(JSON.stringify({ error: "no live figures yet" }), {
      status: 503,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  return new Response(JSON.stringify(doc), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": "*",
      ...CACHE_HEADERS,
    },
  });
}
