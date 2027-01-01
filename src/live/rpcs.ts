import { setTimeout as sleep } from "node:timers/promises";
import type { Fetch, SourceContext } from "./readers/http";
import { RPC_HEAD_TIMEOUT_MS } from "./readers/rpc";
import { bestHeight, endpointKey } from "./rpc-state";
import committed from "./snapshot.json";
import {
  isRecord,
  parseRpcStatus,
  type RpcCheck,
  type RpcListEntry,
  type RpcNetworkId,
  type RpcNetworkStatus,
  type RpcStatus,
  readListEntry,
  rpcNetworks,
} from "./types";

export const CHAINLIST_URL = "https://chainlist.org/rpcs.json";
export const LIST_MAX_AGE_MS = 24 * 60 * 60 * 1000;
export const LIST_RETRY_MS = 60 * 60 * 1000;
export const LIST_TIMEOUT_MS = 5000;
const EPOCH = new Date(0).toISOString();
export const RPC_STATUS_BUDGET_MS = 4000;

export const addedEndpoints: Record<RpcNetworkId, RpcListEntry[]> = {
  mainnet: [{ url: "https://etc.blockscout.com/api/eth-rpc", openSource: true }],
  mordor: [{ url: "https://etc-mordor.blockscout.com/api/eth-rpc", openSource: true }],
};

export function withAdded(network: RpcNetworkId, entries: RpcListEntry[]): RpcListEntry[] {
  const seen = new Set(entries.map((e) => endpointKey(e.url)));
  return [...entries, ...addedEndpoints[network].filter((e) => !seen.has(endpointKey(e.url)))];
}

export function parseChainlist(raw: unknown): Record<RpcNetworkId, RpcListEntry[]> | undefined {
  if (!Array.isArray(raw)) return;
  const out = { mainnet: [], mordor: [] } as Record<RpcNetworkId, RpcListEntry[]>;
  let found = false;
  for (const [network, chainId] of Object.entries(rpcNetworks) as [RpcNetworkId, number][]) {
    const chain = raw.find((c) => isRecord(c) && c.chainId === chainId);
    if (!isRecord(chain) || !Array.isArray(chain.rpc)) continue;
    found = true;
    const seen = new Set<string>();
    for (const item of chain.rpc) {
      const rpc = typeof item === "string" ? { url: item } : item;
      if (!isRecord(rpc) || typeof rpc.url !== "string" || rpc.url.includes("${")) continue;
      const entry = readListEntry({ ...rpc, openSource: rpc.isOpenSource });
      if (!entry || seen.has(endpointKey(entry.url))) continue;
      seen.add(endpointKey(entry.url));
      out[network].push(entry);
    }
  }
  return found ? out : undefined;
}

export function committedRpcs(): RpcStatus | undefined {
  const rpcs = parseRpcStatus((committed as { rpcs?: unknown }).rpcs);
  return rpcs ? { ...rpcs, stale: true } : undefined;
}

const probeable = (url: string) => /^https?:\/\//.test(url);

const errorWord = (error: unknown): string => {
  const name = error instanceof Error ? error.name : "";
  if (name === "TimeoutError" || name === "AbortError") return "timeout";
  const message = error instanceof Error ? error.message : "";
  return /^(http \d+|rpc error|rate limited|no answer)$/.test(message) ? message : "no answer";
};

const sendRpcRequest = (
  fetcher: Fetch,
  url: string,
  method: string,
  params: unknown[],
  timeoutMs: number,
) =>
  fetcher(url, {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    signal: AbortSignal.timeout(timeoutMs),
  });

async function rpcNumber(
  fetcher: Fetch,
  url: string,
  method: string,
  timeoutMs: number,
): Promise<number> {
  const response = await sendRpcRequest(fetcher, url, method, [], timeoutMs);
  if (response.status === 429) throw new Error("rate limited");
  if (!response.ok) throw new Error(`http ${response.status}`);
  const body: unknown = await response.json().catch(() => undefined);
  if (isRecord(body) && body.error !== undefined) {
    const message = isRecord(body.error) ? String(body.error.message ?? "") : "";
    throw new Error(/rate.?limit|too many requests/i.test(message) ? "rate limited" : "rpc error");
  }
  const result = isRecord(body) ? body.result : undefined;
  const n = typeof result === "string" && /^0x[0-9a-f]+$/i.test(result) ? Number(result) : NaN;
  if (!Number.isSafeInteger(n)) throw new Error("no answer");
  return n;
}

export async function probeEndpoint(
  ctx: SourceContext,
  entry: RpcListEntry,
  at: string,
): Promise<RpcCheck> {
  const timeout = Math.min(ctx.timeoutMs, RPC_HEAD_TIMEOUT_MS);
  const started = performance.now();
  const [chain, block] = await Promise.allSettled([
    rpcNumber(ctx.fetch, entry.url, "eth_chainId", timeout),
    rpcNumber(ctx.fetch, entry.url, "eth_blockNumber", timeout).then((height) => ({
      height,
      latencyMs: Math.round(performance.now() - started),
    })),
  ]);
  const check: RpcCheck = { ...entry, checkedAt: at, up: block.status === "fulfilled" };
  if (chain.status === "fulfilled") check.chainId = chain.value;
  if (block.status === "fulfilled") {
    check.height = block.value.height;
    check.latencyMs = block.value.latencyMs;
  } else check.error = errorWord(block.reason);
  return check;
}

export const ARCHIVE_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * The address is the miner of block 1, which holds a balance from that block on. Probed at block 1
 * and a mid-history block.
 */
export const ARCHIVE_PROBES: Readonly<Record<number, { address: string; blocks: number[] }>> = {
  61: { address: "0x05a56e2d52c817161883f50c441c3228cfe54d9f", blocks: [1, 10_000_000] },
  63: { address: "0x893defcfe8dc3b7fe2b95c2ddd6415ac2f1eb582", blocks: [1, 8_000_000] },
};

export const PRUNED_STATE =
  /missing trie node|header not found|world state|state (is )?(not available|unavailable)|pruned|historical state|unknown block|block not found/i;

interface BalanceAnswer {
  kind: "state" | "pruned" | "unknown";
  detail: string;
}

async function balanceAt(
  fetcher: Fetch,
  url: string,
  address: string,
  block: number,
  timeoutMs: number,
): Promise<BalanceAnswer> {
  try {
    const response = await sendRpcRequest(
      fetcher,
      url,
      "eth_getBalance",
      [address, `0x${block.toString(16)}`],
      timeoutMs,
    );
    if (response.status === 429) return { kind: "unknown", detail: "rate limited" };
    const body: unknown = await response.json().catch(() => undefined);
    if (isRecord(body) && isRecord(body.error)) {
      const message = String(body.error.message ?? "").slice(0, 160);
      return { kind: PRUNED_STATE.test(message) ? "pruned" : "unknown", detail: message };
    }
    if (!response.ok) return { kind: "unknown", detail: `http ${response.status}` };
    if (!isRecord(body)) return { kind: "unknown", detail: "no answer" };
    // Besu answers null for a block whose state it has dropped.
    if (body.result === null) return { kind: "pruned", detail: "null result" };
    if (typeof body.result === "string" && /^0x[0-9a-f]+$/i.test(body.result))
      return { kind: "state", detail: body.result };
    return { kind: "unknown", detail: "no answer" };
  } catch (error) {
    return { kind: "unknown", detail: errorWord(error) };
  }
}

export interface ArchiveProbe {
  archive?: boolean;
  details: string[];
}

/**
 * One host allows only two requests a second on its free plan, and the head check has spent both
 * just before.
 */
export const ARCHIVE_GAP_MS = 1000;

export async function probeArchive(
  ctx: SourceContext,
  url: string,
  chainId: number,
  gapMs = ARCHIVE_GAP_MS,
): Promise<ArchiveProbe> {
  const probe = ARCHIVE_PROBES[chainId];
  if (!probe) return { details: [`no probe for chain ${chainId}`] };
  const timeout = Math.min(ctx.timeoutMs, RPC_HEAD_TIMEOUT_MS);
  const details: string[] = [];
  for (const block of probe.blocks) {
    if (gapMs > 0) await sleep(gapMs);
    const answer = await balanceAt(ctx.fetch, url, probe.address, block, timeout);
    details.push(answer.detail);
    if (answer.kind === "pruned") return { archive: false, details };
    if (answer.kind === "unknown") return { details };
  }
  return { archive: true, details };
}

export const ARCHIVE_BUDGET_MS =
  Math.max(...Object.values(ARCHIVE_PROBES).map((p) => p.blocks.length)) *
    (ARCHIVE_GAP_MS + RPC_HEAD_TIMEOUT_MS) +
  500;

export interface ListRead {
  entries: Record<RpcNetworkId, RpcListEntry[]>;
  fetchedAt: string;
  etag?: string;
}

export async function readChainlist(
  fetcher: Fetch,
  etag: string | undefined,
  at: string,
  timeoutMs = LIST_TIMEOUT_MS,
): Promise<ListRead | "unchanged" | undefined> {
  try {
    const response = await fetcher(CHAINLIST_URL, {
      headers: { accept: "application/json", ...(etag ? { "if-none-match": etag } : {}) },
      signal: AbortSignal.timeout(Math.min(timeoutMs, LIST_TIMEOUT_MS)),
    });
    if (response.status === 304) return "unchanged";
    if (!response.ok) return;
    const entries = parseChainlist(await response.json());
    if (!entries) return;
    const tag = response.headers.get("etag") ?? undefined;
    return { entries, fetchedAt: at, ...(tag ? { etag: tag } : {}) };
  } catch {
    return;
  }
}

export interface CheckOptions {
  previous?: RpcStatus;
  archiveGapMs?: number;
}

export async function checkRpcs(
  ctx: SourceContext,
  options: CheckOptions = {},
): Promise<RpcStatus> {
  const now = ctx.now ?? new Date();
  const at = now.toISOString();
  const held = options.previous ?? committedRpcs();
  const heldEntries = (network: RpcNetworkId): RpcListEntry[] =>
    withAdded(
      network,
      (held?.networks[network].endpoints ?? []).map(({ url, tracking, openSource }) => ({
        url,
        ...(tracking ? { tracking } : {}),
        ...(openSource !== undefined ? { openSource } : {}),
      })),
    );
  const age = (iso?: string) => (iso ? now.getTime() - Date.parse(iso) : Number.POSITIVE_INFINITY);
  const due =
    age(held?.list.fetchedAt) >= LIST_MAX_AGE_MS && age(held?.list.triedAt) >= LIST_RETRY_MS;
  const listRead = due
    ? readChainlist(ctx.fetch, held?.list.etag, at, ctx.timeoutMs)
    : Promise.resolve(undefined);

  const lastUp = new Map<string, string>();
  const archived = new Map<string, Pick<RpcCheck, "archive" | "archiveAt">>();
  for (const network of Object.keys(rpcNetworks) as RpcNetworkId[])
    for (const e of held?.networks[network].endpoints ?? []) {
      if (e.lastUpAt) lastUp.set(endpointKey(e.url), e.lastUpAt);
      if (e.archive !== undefined)
        archived.set(endpointKey(e.url), { archive: e.archive, archiveAt: e.archiveAt });
    }

  const within = <T>(work: Promise<T>, fallback: T, budgetMs: number): Promise<T> =>
    new Promise((resolve) => {
      const timer = setTimeout(() => resolve(fallback), budgetMs);
      void work.then((value) => {
        clearTimeout(timer);
        resolve(value);
      });
    });
  // Runs after the head check, so the extra requests never land beside it on a host with a tight
  // rate limit.
  const withArchive = async (check: RpcCheck): Promise<RpcCheck> => {
    const last = archived.get(endpointKey(check.url));
    const kept = last ? { ...check, ...last } : check;
    if (!check.up || check.chainId === undefined || !ARCHIVE_PROBES[check.chainId]) return kept;
    if (age(last?.archiveAt) < ARCHIVE_MAX_AGE_MS) return kept;
    const found = await within(
      probeArchive(ctx, check.url, check.chainId, options.archiveGapMs),
      { details: [] },
      ARCHIVE_BUDGET_MS,
    );
    return found.archive === undefined ? kept : { ...check, archive: found.archive, archiveAt: at };
  };
  const budget = (entry: RpcListEntry): Promise<RpcCheck> =>
    within(
      probeEndpoint(ctx, entry, at),
      {
        ...entry,
        checkedAt: at,
        up: false,
        error: "timeout",
      },
      RPC_STATUS_BUDGET_MS,
    ).then(withArchive);
  const probed = new Map<string, Promise<RpcCheck>>();
  for (const network of Object.keys(rpcNetworks) as RpcNetworkId[])
    for (const entry of heldEntries(network))
      if (probeable(entry.url) && !probed.has(endpointKey(entry.url)))
        probed.set(endpointKey(entry.url), budget(entry));

  const [read, checks] = await Promise.all([
    listRead,
    Promise.all([...probed].map(async ([key, check]) => [key, await check] as const)),
  ]);
  const results = new Map(checks);
  const fresh = read && read !== "unchanged" ? read : undefined;
  const { triedAt: _, ...kept } = held?.list ?? { url: CHAINLIST_URL, fetchedAt: EPOCH };
  const list: RpcStatus["list"] = fresh
    ? {
        url: CHAINLIST_URL,
        fetchedAt: fresh.fetchedAt,
        ...(fresh.etag ? { etag: fresh.etag } : {}),
      }
    : read === "unchanged"
      ? { ...kept, fetchedAt: at }
      : due
        ? { ...kept, triedAt: at }
        : (held?.list ?? kept);

  const networkStatus = (network: RpcNetworkId): RpcNetworkStatus => {
    const entries = fresh ? withAdded(network, fresh.entries[network]) : heldEntries(network);
    const endpoints = entries.map((entry): RpcCheck => {
      const key = endpointKey(entry.url);
      const { url: _, tracking: __, openSource: ___, ...found } = results.get(key) ?? { up: false };
      const check: RpcCheck = { ...entry, ...found };
      const last = check.up ? at : lastUp.get(key);
      if (last) check.lastUpAt = last;
      return check;
    });
    return { chainId: rpcNetworks[network], endpoints };
  };
  return {
    list,
    checkedAt: at,
    networks: { mainnet: networkStatus("mainnet"), mordor: networkStatus("mordor") },
  };
}

export function withBest(status: RpcStatus, mainnetHeight?: number): RpcStatus {
  const set = (network: RpcNetworkId, reference?: number): RpcNetworkStatus => {
    const { best: _, ...rest } = status.networks[network];
    const best = bestHeight(rest.endpoints, rest.chainId, reference);
    return best === undefined ? rest : { ...rest, best };
  };
  return {
    ...status,
    networks: { mainnet: set("mainnet", mainnetHeight), mordor: set("mordor") },
  };
}
