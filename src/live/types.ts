import { isRelease } from "../links/release";

export interface LiveSource {
  id: string;
  name: string;
  url: string;
}

export interface LiveChange {
  abs: number;
  pct: number;
  period: "24h";
  from: string;
  source: LiveSource;
}

export interface LiveFigure {
  value: number;
  source: LiveSource;
  fetchedAt: string;
  stale?: true;
  breakdown?: Record<string, number>;
  change?: LiveChange;
  breakdownChange?: Record<string, LiveChange>;
  sources?: LiveSource[];
  note?: string;
  days?: FigureDay[];
}

export type FigureDay = [string, number];

export const figureKeys = [
  "priceUsd",
  "priceChange24h",
  "marketCapUsd",
  "height",
  "difficulty",
  "totalDifficulty",
  "blockTime",
  "blockTimeMax",
  "gasPrice",
  "blockFullness",
  "hashrate",
  "era",
  "blocksToNextEra",
  "daysToNextEra",
  "blockReward",
  "supply",
  "supplyCapShare",
  "workShareOfEthFreeze",
  "transactions24h",
  "transactionsTotal",
  "addresses",
  "accounts",
  "pendingTransactions",
  "nodes",
  "nodeCountries",
  "nodeVersions",
  "daysSinceGenesis",
] as const;

export type FigureKey = (typeof figureKeys)[number];

export type LiveFigures = Partial<Record<FigureKey, LiveFigure>>;

export const rpcTrackings = ["none", "limited", "yes"] as const;
export type RpcTracking = (typeof rpcTrackings)[number];

export const rpcNetworks = { mainnet: 61, mordor: 63 } as const;
export type RpcNetworkId = keyof typeof rpcNetworks;

export interface RpcListEntry {
  url: string;
  tracking?: RpcTracking;
  openSource?: boolean;
}

export interface RpcCheck extends RpcListEntry {
  checkedAt?: string;
  up: boolean;
  chainId?: number;
  height?: number;
  latencyMs?: number;
  lastUpAt?: string;
  archive?: boolean;
  archiveAt?: string;
  error?: string;
}

export interface RpcNetworkStatus {
  chainId: number;
  best?: number;
  endpoints: RpcCheck[];
}

export interface RpcStatus {
  list: {
    url: string;
    fetchedAt: string;
    etag?: string;
    triedAt?: string;
  };
  checkedAt: string;
  networks: Record<RpcNetworkId, RpcNetworkStatus>;
  stale?: true;
}

export interface PoolFigure {
  value: number;
  source: LiveSource;
  fetchedAt: string;
  stale?: true;
}

export interface PoolRow {
  id?: string;
  name: string;
  addresses: string[];
  blocks: number;
  share: number;
  hashrate?: number;
  balance?: PoolFigure;
  reported?: PoolFigure;
}

export interface PoolStatus {
  source: LiveSource;
  fetchedAt: string;
  window: { blocks: number; from: number; to: number; fromAt: string; toAt: string };
  pools: PoolRow[];
  other?: { blocks: number; share: number; addresses: number };
  stale?: true;
}

export const commandSafe = (text: string): boolean => /^\w[\w.+-]*$/.test(text);

export const nixHash = (text: string): boolean => /^sha256-[A-Za-z0-9+/]{43}=$/.test(text);

export interface ClientRelease {
  tag: string;
  date: string;
  url: string;
  file?: string;
  sums?: string;
  hash?: string;
}

export interface ClientReleases {
  checkedAt: string;
  clients: Record<string, ClientRelease>;
}

export const clientNodeKeys = [
  "core-geth",
  "fukuii",
  "getc",
  "nethermind",
  "retc",
  "besu",
  "other-core-geth",
  "other",
] as const;

export interface ClientNodes {
  checkedAt: string;
  counts: Partial<Record<(typeof clientNodeKeys)[number], number>>;
}

export interface LiveDoc {
  version: 1;
  generatedAt: string;
  figures: LiveFigures;
  failed: string[];
  disagreed?: string[];
  rpcs?: RpcStatus;
  pools?: PoolStatus;
  releases?: ClientReleases;
  clientNodes?: ClientNodes;
}

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isIso = (value: unknown): value is string =>
  typeof value === "string" && !Number.isNaN(Date.parse(value));

function readSource(raw: unknown): LiveSource | undefined {
  if (!isRecord(raw) || typeof raw.id !== "string" || typeof raw.name !== "string") return;
  if (typeof raw.url !== "string") return;
  return { id: raw.id, name: raw.name, url: raw.url };
}

function readChange(raw: unknown): LiveChange | undefined {
  if (!isRecord(raw) || raw.period !== "24h" || !isIso(raw.from)) return;
  const { abs, pct } = raw;
  if (typeof abs !== "number" || !Number.isFinite(abs)) return;
  if (typeof pct !== "number" || !Number.isFinite(pct)) return;
  const source = readSource(raw.source);
  if (!source) return;
  return { abs, pct, period: "24h", from: raw.from, source };
}

export function readDays(raw: unknown): FigureDay[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (d): d is FigureDay =>
        Array.isArray(d) &&
        d.length === 2 &&
        typeof d[0] === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(d[0]) &&
        typeof d[1] === "number" &&
        Number.isFinite(d[1]),
    )
    .sort((a, b) => a[0].localeCompare(b[0]));
}

function readFigure(raw: unknown): LiveFigure | undefined {
  if (!isRecord(raw) || typeof raw.value !== "number" || !Number.isFinite(raw.value)) return;
  const source = readSource(raw.source);
  if (!source || !isIso(raw.fetchedAt)) return;
  const figure: LiveFigure = { value: raw.value, source, fetchedAt: raw.fetchedAt };
  if (raw.stale === true) figure.stale = true;
  const change = figure.stale ? undefined : readChange(raw.change);
  if (change) figure.change = change;
  if (isRecord(raw.breakdown)) {
    const entries = Object.entries(raw.breakdown).filter(
      (e): e is [string, number] => typeof e[1] === "number",
    );
    figure.breakdown = Object.fromEntries(entries);
  }
  if (!figure.stale && isRecord(raw.breakdownChange)) {
    const entries = Object.entries(raw.breakdownChange).flatMap(([client, value]) => {
      const read = readChange(value);
      return read ? [[client, read] as const] : [];
    });
    if (entries.length > 0) figure.breakdownChange = Object.fromEntries(entries);
  }
  if (Array.isArray(raw.sources)) {
    const sources = raw.sources.flatMap((s) => readSource(s) ?? []);
    if (sources.length > 0) figure.sources = sources;
  }
  if (typeof raw.note === "string") figure.note = raw.note;
  if (Array.isArray(raw.days)) figure.days = readDays(raw.days);
  return figure;
}

export function parseLiveDoc(raw: unknown): LiveDoc | undefined {
  if (!isRecord(raw) || raw.version !== 1 || !isIso(raw.generatedAt) || !isRecord(raw.figures))
    return;
  const figures: LiveFigures = {};
  for (const key of figureKeys) {
    const figure = readFigure(raw.figures[key]);
    if (figure) figures[key] = figure;
  }
  const failed = Array.isArray(raw.failed)
    ? raw.failed.filter((id): id is string => typeof id === "string")
    : [];
  const doc: LiveDoc = { version: 1, generatedAt: raw.generatedAt, figures, failed };
  const disagreed = Array.isArray(raw.disagreed)
    ? raw.disagreed.filter((d): d is string => typeof d === "string")
    : [];
  if (disagreed.length > 0) doc.disagreed = disagreed;
  const rpcs = parseRpcStatus(raw.rpcs);
  if (rpcs) doc.rpcs = rpcs;
  const pools = parsePoolStatus(raw.pools);
  if (pools) doc.pools = pools;
  const releases = parseReleases(raw.releases);
  if (releases) doc.releases = releases;
  const clientNodes = parseClientNodes(raw.clientNodes);
  if (clientNodes) doc.clientNodes = clientNodes;
  return doc;
}

export function parseClientNodes(raw: unknown): ClientNodes | undefined {
  if (!isRecord(raw) || !isIso(raw.checkedAt) || !isRecord(raw.counts)) return;
  const counts: ClientNodes["counts"] = {};
  for (const key of clientNodeKeys) {
    const count = raw.counts[key];
    // A chart draws a line for each, so a number out of all proportion is no count.
    if (Number.isInteger(count) && Number(count) > 0 && Number(count) < 20_000)
      counts[key] = Number(count);
  }
  return Object.keys(counts).length > 0 ? { checkedAt: raw.checkedAt, counts } : undefined;
}

const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

export function readListEntry(raw: unknown): RpcListEntry | undefined {
  if (!isRecord(raw) || typeof raw.url !== "string" || !/^(https?|wss?):\/\/[^\s]+$/.test(raw.url))
    return;
  const entry: RpcListEntry = { url: raw.url };
  if (rpcTrackings.includes(raw.tracking as RpcTracking))
    entry.tracking = raw.tracking as RpcTracking;
  if (typeof raw.openSource === "boolean") entry.openSource = raw.openSource;
  return entry;
}

function readCheck(raw: unknown): RpcCheck | undefined {
  const entry = readListEntry(raw);
  if (!entry || !isRecord(raw)) return;
  const check: RpcCheck = { ...entry, up: raw.up === true };
  if (isIso(raw.checkedAt)) check.checkedAt = raw.checkedAt;
  if (isCount(raw.chainId)) check.chainId = raw.chainId;
  if (isCount(raw.height)) check.height = raw.height;
  if (isCount(raw.latencyMs)) check.latencyMs = raw.latencyMs;
  if (isIso(raw.lastUpAt)) check.lastUpAt = raw.lastUpAt;
  if (typeof raw.archive === "boolean" && isIso(raw.archiveAt)) {
    check.archive = raw.archive;
    check.archiveAt = raw.archiveAt;
  }
  if (typeof raw.error === "string") check.error = raw.error.slice(0, 40);
  return check;
}

function readNetwork(raw: unknown, chainId: number): RpcNetworkStatus {
  const network: RpcNetworkStatus = { chainId, endpoints: [] };
  if (!isRecord(raw)) return network;
  if (isCount(raw.best)) network.best = raw.best;
  if (Array.isArray(raw.endpoints))
    network.endpoints = raw.endpoints.flatMap((e) => readCheck(e) ?? []);
  return network;
}

export function parseRpcStatus(raw: unknown): RpcStatus | undefined {
  if (!isRecord(raw) || !isIso(raw.checkedAt) || !isRecord(raw.list) || !isRecord(raw.networks))
    return;
  const { url, fetchedAt, etag, triedAt } = raw.list;
  if (typeof url !== "string" || !isIso(fetchedAt)) return;
  const networks = raw.networks;
  const status: RpcStatus = {
    list: {
      url,
      fetchedAt,
      ...(typeof etag === "string" ? { etag } : {}),
      ...(isIso(triedAt) ? { triedAt } : {}),
    },
    checkedAt: raw.checkedAt,
    networks: {
      mainnet: readNetwork(networks.mainnet, rpcNetworks.mainnet),
      mordor: readNetwork(networks.mordor, rpcNetworks.mordor),
    },
  };
  if (raw.stale === true) status.stale = true;
  return status;
}

export function parseReleases(raw: unknown): ClientReleases | undefined {
  if (!isRecord(raw) || typeof raw.checkedAt !== "string" || !isRecord(raw.clients)) return;
  if (Number.isNaN(Date.parse(raw.checkedAt))) return;
  const clients = Object.entries(raw.clients).flatMap(([id, r]) =>
    isRecord(r) &&
    typeof r.tag === "string" &&
    typeof r.url === "string" &&
    isRelease(r.url) &&
    typeof r.date === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(r.date)
      ? [
          [
            id,
            {
              tag: r.tag,
              date: r.date,
              url: r.url,
              ...(typeof r.file === "string" &&
              (r.sums === undefined || (typeof r.sums === "string" && commandSafe(r.sums))) &&
              [r.tag, r.file].every(commandSafe)
                ? {
                    file: r.file,
                    ...(typeof r.sums === "string" ? { sums: r.sums } : {}),
                    ...(typeof r.hash === "string" && nixHash(r.hash) ? { hash: r.hash } : {}),
                  }
                : {}),
            },
          ] as const,
        ]
      : [],
  );
  return { checkedAt: raw.checkedAt, clients: Object.fromEntries(clients) };
}

export function newerRelease(
  live: ClientRelease | undefined,
  known: { tag: string; date?: string } | undefined,
): ClientRelease | undefined {
  if (!live || live.tag === known?.tag) return;
  return known?.date && live.date < known.date ? undefined : live;
}

export function newerRpcs(
  a: RpcStatus | undefined,
  b: RpcStatus | undefined,
): RpcStatus | undefined {
  if (!a) return b;
  if (!b) return a;
  if (!a.stale !== !b.stale) return a.stale ? b : a;
  return Date.parse(b.checkedAt) >= Date.parse(a.checkedAt) ? b : a;
}

export function newerDoc(a: LiveDoc | undefined, b: LiveDoc | undefined): LiveDoc | undefined {
  if (!a) return b;
  if (!b) return a;
  return Date.parse(b.generatedAt) > Date.parse(a.generatedAt) ? b : a;
}

export function betterFigure(
  a: LiveFigure | undefined,
  b: LiveFigure | undefined,
): LiveFigure | undefined {
  if (!a) return b;
  if (!b) return a;
  if (!a.stale !== !b.stale) return a.stale ? b : a;
  return Date.parse(b.fetchedAt) >= Date.parse(a.fetchedAt) ? b : a;
}

/** What an island needs of the snapshot, so the page does not carry all of it once per island. */
export function pickFigures(doc: LiveDoc, keys: readonly FigureKey[]): LiveDoc {
  const figures: LiveFigures = {};
  for (const key of keys) if (doc.figures[key]) figures[key] = doc.figures[key];
  return { version: doc.version, generatedAt: doc.generatedAt, figures, failed: [] };
}

export function mergeDocs(a: LiveDoc, b: LiveDoc | undefined): LiveDoc {
  if (!b) return a;
  const newer = newerDoc(a, b) ?? a;
  const older = newer === a ? b : a;
  const figures: LiveFigures = {};
  for (const key of figureKeys) {
    const figure = betterFigure(older.figures[key], newer.figures[key]);
    if (figure) figures[key] = figure;
  }
  const { rpcs: _, pools: __, releases: ___, clientNodes: ____, ...rest } = newer;
  const out: LiveDoc = { ...rest, figures };
  const rpcs = newerRpcs(older.rpcs, newer.rpcs);
  if (rpcs) out.rpcs = rpcs;
  const pools = newerPools(older.pools, newer.pools);
  if (pools) out.pools = pools;
  const releases = [older.releases, newer.releases]
    .filter((r) => r !== undefined)
    .reduce<ClientReleases | undefined>(
      (a, b) => (a && Date.parse(a.checkedAt) > Date.parse(b.checkedAt) ? a : b),
      undefined,
    );
  if (releases) out.releases = releases;
  const [a1, b1] = [older.clientNodes, newer.clientNodes];
  const clientNodes =
    a1 && b1 ? (Date.parse(a1.checkedAt) > Date.parse(b1.checkedAt) ? a1 : b1) : (b1 ?? a1);
  if (clientNodes) out.clientNodes = clientNodes;
  return out;
}

function readPoolFigure(raw: unknown): PoolFigure | undefined {
  if (!isRecord(raw) || typeof raw.value !== "number" || !Number.isFinite(raw.value)) return;
  const source = readSource(raw.source);
  if (!source || !isIso(raw.fetchedAt)) return;
  const figure: PoolFigure = { value: raw.value, source, fetchedAt: raw.fetchedAt };
  if (raw.stale === true) figure.stale = true;
  return figure;
}

function readPoolRow(raw: unknown): PoolRow | undefined {
  if (!isRecord(raw) || typeof raw.name !== "string" || !isCount(raw.blocks)) return;
  if (typeof raw.share !== "number" || !Number.isFinite(raw.share)) return;
  const addresses = Array.isArray(raw.addresses)
    ? raw.addresses.filter((a): a is string => typeof a === "string" && /^0x[0-9a-f]{40}$/.test(a))
    : [];
  const row: PoolRow = {
    name: raw.name.slice(0, 80),
    addresses,
    blocks: raw.blocks,
    share: raw.share,
  };
  if (typeof raw.id === "string" && /^[a-z0-9-]+$/.test(raw.id)) row.id = raw.id;
  if (isCount(raw.hashrate)) row.hashrate = raw.hashrate;
  const balance = readPoolFigure(raw.balance);
  if (balance) row.balance = balance;
  const reported = readPoolFigure(raw.reported);
  if (reported) row.reported = reported;
  return row;
}

export function parsePoolStatus(raw: unknown): PoolStatus | undefined {
  if (!isRecord(raw) || !isIso(raw.fetchedAt) || !isRecord(raw.window) || !Array.isArray(raw.pools))
    return;
  const source = readSource(raw.source);
  const { blocks, from, to, fromAt, toAt } = raw.window;
  if (!source || !isCount(blocks) || !isCount(from) || !isCount(to)) return;
  if (!isIso(fromAt) || !isIso(toAt)) return;
  const status: PoolStatus = {
    source,
    fetchedAt: raw.fetchedAt,
    window: { blocks, from, to, fromAt, toAt },
    pools: raw.pools.flatMap((p) => readPoolRow(p) ?? []),
  };
  if (isRecord(raw.other)) {
    const { blocks: b, share, addresses } = raw.other;
    if (isCount(b) && isCount(share) && isCount(addresses))
      status.other = { blocks: b, share, addresses };
  }
  if (raw.stale === true) status.stale = true;
  return status;
}

export function newerPools(
  a: PoolStatus | undefined,
  b: PoolStatus | undefined,
): PoolStatus | undefined {
  if (!a) return b;
  if (!b) return a;
  if (!a.stale !== !b.stale) return a.stale ? b : a;
  return Date.parse(b.fetchedAt) >= Date.parse(a.fetchedAt) ? b : a;
}
