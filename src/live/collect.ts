import { earlierChanges, priceChange } from "./change";
import { readClientNodes } from "./client-nodes";
import { derive } from "./derive";
import type { MempoolTally } from "./mempool";
import { type PoolTally, poolShares, withPoolFigures } from "./pools";
import { checkReleases } from "./releases";
import { checkRpcs, withBest } from "./rpcs";
import {
  readers as defaultReaders,
  type EarlierReading,
  type Fetch,
  type Reading,
  type SourceReader,
} from "./sources";
import {
  type FigureKey,
  figureKeys,
  type LiveDoc,
  type LiveFigure,
  type LiveFigures,
  type LiveSource,
  type PoolStatus,
} from "./types";

export interface CollectOptions {
  previous?: LiveDoc;
  fetch?: Fetch;
  now?: () => Date;
  timeoutMs?: number;
  readers?: SourceReader[];
  random?: () => number;
  checkRpcs?: boolean;
  checkReleases?: boolean;
  countClients?: boolean;
  archiveGapMs?: number;
  poolTally?: PoolTally;
  mempool?: MempoolTally;
  poolRetryMs?: number;
  coldBlocks?: number;
}

export interface Collected {
  doc: LiveDoc;
  poolTally?: PoolTally;
  mempool?: MempoolTally;
}

export const DEFAULT_TIMEOUT_MS = 6000;

const derivedKeys = new Set<FigureKey>([
  "hashrate",
  "era",
  "blocksToNextEra",
  "daysToNextEra",
  "blockReward",
  "supply",
  "supplyCapShare",
  "workShareOfEthFreeze",
  "daysSinceGenesis",
]);

export async function collect(options: CollectOptions = {}): Promise<LiveDoc> {
  return (await collectWithState(options)).doc;
}

export async function collectWithState(options: CollectOptions = {}): Promise<Collected> {
  const now = options.now ?? (() => new Date());
  const ctx = {
    fetch: options.fetch ?? globalThis.fetch.bind(globalThis),
    timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    now: now(),
    previous: options.previous,
    random: options.random,
    poolTally: options.poolTally,
    mempool: options.mempool,
    poolRetryMs: options.poolRetryMs,
    coldBlocks: options.coldBlocks,
  };
  const list = options.readers ?? defaultReaders;
  const rpcCheck =
    options.checkRpcs === false
      ? undefined
      : checkRpcs(ctx, {
          previous: options.previous?.rpcs,
          archiveGapMs: options.archiveGapMs,
        }).catch(() => undefined);
  const releaseCheck =
    options.checkReleases === false
      ? undefined
      : checkReleases(ctx, options.previous?.releases).catch(() => undefined);
  const clientCount =
    options.countClients === false ? undefined : readClientNodes(ctx).catch(() => undefined);
  const settled = await Promise.allSettled(
    list.map(async (reader) => {
      const result = await reader.read(ctx);
      return { result, fetchedAt: now().toISOString() };
    }),
  );

  const fresh: LiveFigures = {};
  const failed: string[] = [];
  const earlier: EarlierReading[] = [];
  const disagreed: string[] = [];
  let poolTally: PoolTally | undefined;
  let mempool: MempoolTally | undefined;
  let poolsAt: string | undefined;
  let balances:
    | { values: Record<string, number>; source: LiveSource; fetchedAt: string }
    | undefined;
  const reported: Record<string, { value: number; source: LiveSource; fetchedAt: string }> = {};
  settled.forEach((result, i) => {
    const id = (list[i] as SourceReader).id;
    if (result.status === "rejected") {
      failed.push(id);
      return;
    }
    const { readings, failed: parts, earlier: before = [] } = result.value.result;
    const { fetchedAt } = result.value;
    earlier.push(...before);
    disagreed.push(...(result.value.result.disagreed ?? []));
    const { poolTally: tally, balances: read, reported: own } = result.value.result;
    if (tally) [poolTally, poolsAt] = [tally, fetchedAt];
    if (result.value.result.mempool) mempool = result.value.result.mempool;
    if (read) balances = { ...read, fetchedAt };
    for (const [pool, figure] of Object.entries(own ?? {}))
      reported[pool] = { ...figure, fetchedAt };
    const answered = readings.length > 0 || tally || Object.keys(own ?? {}).length > 0;
    if (!answered) failed.push(id);
    failed.push(...parts);
    for (const reading of readings as Reading[]) {
      if (fresh[reading.key] || derivedKeys.has(reading.key)) continue;
      const figure: LiveFigure = {
        value: reading.value,
        source: reading.source,
        fetchedAt: result.value.fetchedAt,
      };
      if (reading.breakdown) figure.breakdown = reading.breakdown;
      if (reading.sources) figure.sources = reading.sources;
      if (reading.note) figure.note = reading.note;
      if (reading.days) figure.days = reading.days;
      fresh[reading.key] = figure;
    }
  });

  const figures: LiveFigures = {};
  for (const key of figureKeys) {
    if (derivedKeys.has(key)) continue;
    const figure = fresh[key];
    const last = options.previous?.figures[key];
    if (figure) figures[key] = figure;
    else if (last) {
      const { change: _, ...kept } = last;
      figures[key] = { ...kept, stale: true };
    }
  }

  const at = now();
  const doc: LiveDoc = {
    version: 1,
    generatedAt: at.toISOString(),
    figures: earlierChanges(priceChange(derive(figures, at)), earlier),
    failed,
  };
  if (disagreed.length > 0) doc.disagreed = disagreed;
  const pools = poolStatus(
    poolTally,
    poolsAt,
    at,
    doc.figures.hashrate,
    options.previous?.pools,
    balances,
    reported,
  );
  if (pools) doc.pools = pools;
  const height = figures.height?.stale ? undefined : figures.height?.value;
  const checked = await rpcCheck;
  const rpcs = checked ? withBest(checked, height) : options.previous?.rpcs;
  if (rpcs) doc.rpcs = rpcs;
  const releases = (await releaseCheck) ?? options.previous?.releases;
  if (releases) doc.releases = releases;
  const clientNodes = (await clientCount) ?? options.previous?.clientNodes;
  if (clientNodes) doc.clientNodes = clientNodes;
  return {
    doc,
    poolTally: poolTally ?? options.poolTally,
    mempool: mempool ?? options.mempool,
  };
}

function poolStatus(
  tally: PoolTally | undefined,
  fetchedAt: string | undefined,
  at: Date,
  hashrate: LiveFigure | undefined,
  previous: PoolStatus | undefined,
  balances: Parameters<typeof withPoolFigures>[1],
  reported: Parameters<typeof withPoolFigures>[2],
): PoolStatus | undefined {
  const network = hashrate && !hashrate.stale ? hashrate.value : undefined;
  const fresh = tally && fetchedAt ? poolShares(tally, at, fetchedAt, network) : undefined;
  const shares = fresh ?? (previous ? { ...previous, stale: true as const } : undefined);
  return shares && withPoolFigures(shares, balances, reported, previous);
}
