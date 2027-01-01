import { FALLBACK_BLOCK_TIME } from "../derive";
import { balanceAddresses } from "../pools";
import {
  type Agreed,
  agreeHeads,
  DRAW_SIZE,
  drawOrder,
  drawPool,
  median,
  providerId,
  QUORUM,
  quorumRead,
} from "../quorum";
import { type FigureKey, type LiveSource, rpcNetworks } from "../types";
import {
  DAY_S,
  type EarlierReading,
  getJson,
  num,
  type Reading,
  record,
  type SourceContext,
  type SourceReader,
} from "./http";

export const rpcSource = (endpoint: string): LiveSource => ({
  id: providerId(endpoint),
  name: new URL(endpoint).host,
  url: endpoint,
});

export const RPC_SOURCE_ID = "rpc";

export const agreedSource = (providers: readonly LiveSource[], block: number): LiveSource => ({
  id: RPC_SOURCE_ID,
  name: providers.map((p) => p.name).join(", "),
  url: `https://etc.blockscout.com/block/${block}`,
});

/**
 * Shorter than the general timeout because some endpoints hang rather than refuse, and every run
 * waits for the slowest head.
 */
export const RPC_HEAD_TIMEOUT_MS = 2500;
/**
 * About seven hours of blocks. Over 100 blocks, block luck alone moved the average, and the
 * hashrate with it, by 10% between refreshes.
 */
export const BLOCK_TIME_SPAN = 2000;
export const EARLIER_WINDOW_S = 45 * 60;
export const EARLIER_RETRY_S = 10 * 60;
export const MIN_GAS_GWEI = 1;
export const GAS_BLOCKS = 20;
/**
 * Below this share of the gas limit 1 gwei gets in within a block or two, whatever a node
 * suggests. Above it the node's suggestion is the better guide.
 */
export const GAS_FULL_RATIO = 0.5;
/**
 * Core-Geth and Besu cap eth_feeHistory at 1024 blocks, and Core-Geth returns the newest 1024
 * without an error when asked for more.
 */
export const FEE_HISTORY_MAX = 1024;
export const FEE_HISTORY_FALLBACKS = [256, 64];
export const FULLNESS_MAX_CALLS = 12;

export const RATIO_EPSILON = 1e-9;

export interface Header {
  number: number;
  hash: string;
  timestamp: number;
  difficulty: number;
  totalDifficulty?: number;
  gasUsed?: number;
  gasLimit?: number;
}

export const sameHeader = (a: Header, b: Header) =>
  a.hash === b.hash &&
  a.number === b.number &&
  a.timestamp === b.timestamp &&
  a.difficulty === b.difficulty;

async function rpcCall(
  ctx: SourceContext,
  endpoint: string,
  method: string,
  params: unknown[],
): Promise<unknown> {
  const body = record(
    await getJson(ctx, endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    }),
  );
  if (body.result === undefined || body.result === null)
    throw new Error(`${endpoint} returned nothing for ${method}`);
  return body.result;
}

async function rpcBlock(ctx: SourceContext, endpoint: string, tag: string): Promise<Header> {
  const block = record(await rpcCall(ctx, endpoint, "eth_getBlockByNumber", [tag, false]));
  const number = num(block.number);
  const timestamp = num(block.timestamp);
  const difficulty = num(block.difficulty);
  const hash = block.hash;
  if (
    number === undefined ||
    timestamp === undefined ||
    difficulty === undefined ||
    typeof hash !== "string"
  )
    throw new Error(`${endpoint} returned no block for ${tag}`);
  return {
    number,
    hash: hash.toLowerCase(),
    timestamp,
    difficulty,
    totalDifficulty: num(block.totalDifficulty),
    gasUsed: num(block.gasUsed),
    gasLimit: num(block.gasLimit),
  };
}

const hexTag = (height: number) => `0x${Math.max(height, 1).toString(16)}`;

const blockTimeOver = (header: Header, before: Header) => {
  const blocks = header.number - before.number;
  return blocks > 0 ? (header.timestamp - before.timestamp) / blocks : undefined;
};

export function recommendedGas(suggestedWei?: number, usedRatio?: number): number | undefined {
  if (usedRatio !== undefined && usedRatio < GAS_FULL_RATIO) return MIN_GAS_GWEI;
  if (suggestedWei === undefined) return;
  return Math.max(MIN_GAS_GWEI, suggestedWei / 1e9);
}

export interface FeeHistory {
  oldest: number;
  ratios: number[];
}

export type FeeHistoryCall = (count: number, newest: number) => Promise<FeeHistory>;

async function feeHistory(
  ctx: SourceContext,
  endpoint: string,
  count: number,
  newest: number,
): Promise<FeeHistory> {
  const body = record(
    await rpcCall(ctx, endpoint, "eth_feeHistory", [hexTag(count), hexTag(newest), []]),
  );
  const oldest = num(body.oldestBlock);
  const ratios = Array.isArray(body.gasUsedRatio) ? body.gasUsedRatio.map(num) : [];
  if (oldest === undefined || ratios.length === 0 || ratios.some((r) => r === undefined))
    throw new Error(`${endpoint} returned no fee history`);
  return { oldest, ratios: ratios as number[] };
}

export interface Fullness {
  ratio: number;
  oldest: number;
  newest: number;
  blocks: number;
}

export async function blockFullness(
  call: FeeHistoryCall,
  head: number,
  wanted: number,
): Promise<Fullness | undefined> {
  const want = Math.max(1, Math.min(Math.round(wanted), head));
  let first: FeeHistory | undefined;
  for (const size of [FEE_HISTORY_MAX, ...FEE_HISTORY_FALLBACKS]) {
    try {
      const answer = await call(Math.min(size, want), head);
      if (answer.oldest + answer.ratios.length - 1 === head) {
        first = answer;
        break;
      }
    } catch {
      // Too many blocks for this node, a smaller request next.
    }
  }
  if (!first) return;
  const size = first.ratios.length;
  const chunks: { count: number; newest: number }[] = [];
  for (let covered = size; covered < want && chunks.length + 1 < FULLNESS_MAX_CALLS; ) {
    const count = Math.min(size, want - covered);
    chunks.push({ count, newest: head - covered });
    covered += count;
  }
  const rest = await Promise.allSettled(chunks.map((c) => call(c.count, c.newest)));
  const ratios = [...first.ratios];
  let oldest = first.oldest;
  for (const [i, answer] of rest.entries()) {
    const chunk = chunks[i] as { count: number; newest: number };
    if (answer.status === "rejected") break;
    const { oldest: from, ratios: got } = answer.value;
    if (from + got.length - 1 !== chunk.newest) break;
    ratios.push(...got);
    oldest = from;
    if (got.length < chunk.count) break;
  }
  return {
    ratio: ratios.reduce((a, b) => a + b, 0) / ratios.length,
    oldest,
    newest: head,
    blocks: ratios.length,
  };
}

const spanHours = (blocks: number, blockTime: number) => {
  const hours = (blocks * blockTime) / 3600;
  return `${hours >= 10 ? Math.round(hours) : Math.round(hours * 10) / 10} h`;
};

export function fullnessNote(fullness: Fullness, blockTime: number): string {
  const count = (n: number) => n.toLocaleString("en");
  return `eth_feeHistory mean over the last ${count(fullness.blocks)} blocks (about ${spanHours(fullness.blocks, blockTime)}, ${count(fullness.oldest)} to ${count(fullness.newest)})`;
}

export async function earlierRpc(
  read: (tag: string) => Promise<Header>,
  head: Header,
  blockTime: number,
): Promise<{ header: Header; blockTime: number; hashrate: number } | undefined> {
  const target = head.timestamp - DAY_S;
  const pairAt = (height: number) => {
    const at = Math.min(Math.max(Math.round(height), BLOCK_TIME_SPAN + 1), head.number - 1);
    return Promise.all([read(hexTag(at)), read(hexTag(at - BLOCK_TIME_SPAN))]);
  };
  let [then, before] = await pairAt(head.number - DAY_S / blockTime);
  const off = then.timestamp - target;
  if (Math.abs(off) > EARLIER_RETRY_S) {
    const local = blockTimeOver(then, before);
    [then, before] = await pairAt(then.number - off / (local && local > 0 ? local : blockTime));
  }
  const time = blockTimeOver(then, before);
  if (!time || time <= 0 || Math.abs(then.timestamp - target) > EARLIER_WINDOW_S) return;
  return { header: then, blockTime: time, hashrate: then.difficulty / time };
}

const sameFeeHistory = (a: FeeHistory, b: FeeHistory) =>
  a.oldest === b.oldest &&
  a.ratios.length === b.ratios.length &&
  a.ratios.every((r, i) => Math.abs(r - (b.ratios[i] as number)) <= RATIO_EPSILON);

interface Provider {
  endpoint: string;
  source: LiveSource;
  head: Header;
  height: number;
}

async function askHead(ctx: SourceContext, endpoint: string): Promise<Provider> {
  const [chainId, head] = await Promise.all([
    rpcCall(ctx, endpoint, "eth_chainId", []).then(num),
    rpcBlock(ctx, endpoint, "latest"),
  ]);
  if (chainId !== rpcNetworks.mainnet)
    throw new Error(`chain id ${chainId} against ${rpcNetworks.mainnet}`);
  return { endpoint, source: rpcSource(endpoint), head, height: head.number };
}

export const rpcReader: SourceReader = {
  id: "rpc",
  async read(ctx) {
    const headCtx = { ...ctx, timeoutMs: Math.min(ctx.timeoutMs, RPC_HEAD_TIMEOUT_MS) };
    const order = drawOrder(
      drawPool({ previous: ctx.previous, now: ctx.now ?? new Date() }),
      ctx.random,
    );
    const failed: string[] = [];
    const disagreed: string[] = [];
    const answered: Provider[] = [];
    const ask = async (endpoints: string[]) => {
      const settled = await Promise.allSettled(endpoints.map((e) => askHead(headCtx, e)));
      settled.forEach((s, i) => {
        const id = providerId(endpoints[i] as string);
        if (s.status === "fulfilled") {
          answered.push(s.value);
          return;
        }
        failed.push(id);
        const reason = s.reason instanceof Error ? s.reason.message : "";
        if (reason.startsWith("chain id")) disagreed.push(`${id} ${reason}`);
      });
    };
    await ask(order.slice(0, DRAW_SIZE));
    if (answered.length < DRAW_SIZE)
      await ask(order.slice(DRAW_SIZE, 2 * DRAW_SIZE - answered.length));

    const heads = agreeHeads(answered);
    if (!heads) {
      if (answered.length >= QUORUM)
        disagreed.push(
          `height no agreement among ${answered.map((p) => `${p.source.id} ${p.height}`).join(", ")}`,
        );
      else if (order.length > 0)
        disagreed.push(`height ${answered.length} of ${failed.length + answered.length} answered`);
      return { readings: [], failed, disagreed };
    }
    for (const p of heads.dissent)
      disagreed.push(`${p.source.id} height ${p.height} against ${heads.height}`);
    const providers = heads.agreed;
    const height = heads.height;

    const options = { name: (p: Provider) => p.source.id, notes: disagreed };
    const header = (at: number) =>
      quorumRead(
        providers,
        (p) =>
          p.head.number === at ? Promise.resolve(p.head) : rpcBlock(ctx, p.endpoint, hexTag(at)),
        { ...options, same: sameHeader, what: `block ${at}` },
      );
    const feeNotes: string[] = [];
    const history = (count: number, newest: number) =>
      quorumRead(providers, (p) => feeHistory(ctx, p.endpoint, count, newest), {
        ...options,
        notes: feeNotes,
        same: sameFeeHistory,
        what: `fee history to block ${newest}`,
      });

    const behind = new Map<FigureKey, Agreed<Provider, unknown>[]>();
    const values = new Map<FigureKey, { value: number; note?: string; all?: Provider[] }>();
    const set = (
      key: FigureKey,
      value: number | undefined,
      from: (Agreed<Provider, unknown> | undefined)[],
      extra: { note?: string; all?: Provider[] } = {},
    ) => {
      if (value === undefined || !Number.isFinite(value)) return;
      values.set(key, { value, ...extra });
      behind.set(
        key,
        from.filter((a) => a !== undefined),
      );
    };
    const namesOf = (key: FigureKey): LiveSource[] => {
      const all = values.get(key)?.all ?? [];
      const by = new Set((behind.get(key) ?? []).flatMap((a) => a.answers.map((x) => x.by)));
      return providers.filter((p) => all.includes(p) || by.has(p)).map((p) => p.source);
    };

    set("height", height, [], { all: providers });
    const head = await header(height);
    if (head) {
      set("difficulty", head.value.difficulty, [head]);
      const work = head.answers.flatMap((a) =>
        a.value.totalDifficulty === undefined ? [] : [{ by: a.by, value: a.value.totalDifficulty }],
      );
      if (work.length >= QUORUM && work.every((w) => w.value === work[0]?.value))
        set("totalDifficulty", work[0]?.value, [], { all: work.map((w) => w.by) });
    }

    const gas = (async () => {
      const recent = await history(GAS_BLOCKS, height);
      const ratio = recent
        ? recent.value.ratios.reduce((a, b) => a + b, 0) / recent.value.ratios.length
        : head?.value.gasUsed !== undefined && head.value.gasLimit
          ? head.value.gasUsed / head.value.gasLimit
          : undefined;
      const from = [recent ?? head];
      if (ratio !== undefined && ratio < GAS_FULL_RATIO)
        return set("gasPrice", recommendedGas(undefined, ratio), from);
      const asked = await Promise.allSettled(
        providers.map(async (p) => ({
          by: p,
          wei: num(await rpcCall(ctx, p.endpoint, "eth_gasPrice", [])),
        })),
      );
      const prices = asked.flatMap((s) =>
        s.status === "fulfilled" && s.value.wei !== undefined
          ? [{ by: s.value.by, wei: s.value.wei }]
          : [],
      );
      if (prices.length < QUORUM)
        return void disagreed.push(`gas price ${prices.length} of ${providers.length} answered`);
      set("gasPrice", recommendedGas(median(prices.map((p) => p.wei)), ratio), from, {
        all: prices.map((p) => p.by),
      });
    })().catch(() => undefined);

    const earlier: EarlierReading[] = [];
    let blockTime: number | undefined;
    const back = head ? await header(height - BLOCK_TIME_SPAN) : undefined;
    if (head && back) {
      blockTime = blockTimeOver(head.value, back.value);
      set("blockTime", blockTime, [head, back]);
    }
    const time = blockTime && blockTime > 0 ? blockTime : FALLBACK_BLOCK_TIME;
    const chunks: Agreed<Provider, FeeHistory>[] = [];
    const call: FeeHistoryCall = async (count, newest) => {
      const chunk = await history(count, newest);
      if (!chunk) throw new Error(`no agreed fee history to block ${newest}`);
      chunks.push(chunk);
      return chunk.value;
    };
    const fullness = blockFullness(call, height, DAY_S / time)
      .then((f) => {
        if (f) set("blockFullness", f.ratio * 100, chunks, { note: fullnessNote(f, time) });
      })
      .catch(() => undefined);

    if (head && blockTime) {
      const read = async (tag: string) => {
        const found = await header(Number(tag));
        if (!found) throw new Error(`no agreed block ${tag}`);
        return found.value;
      };
      try {
        const then = await earlierRpc(read, head.value, blockTime);
        if (then) {
          const at = new Date(then.header.timestamp * 1000).toISOString();
          const from: LiveSource = {
            ...agreedSource(namesOf("blockTime"), then.header.number),
            name: `${agreedSource(namesOf("blockTime"), then.header.number).name}, block ${then.header.number}`,
          };
          earlier.push(
            {
              key: "hashrate",
              value: then.hashrate,
              at,
              source: from,
              basis: { difficulty: RPC_SOURCE_ID, blockTime: RPC_SOURCE_ID },
            },
            {
              key: "blockTime",
              value: then.blockTime,
              at,
              source: from,
              basis: { blockTime: RPC_SOURCE_ID },
            },
            {
              key: "difficulty",
              value: then.header.difficulty,
              at,
              source: from,
              basis: { difficulty: RPC_SOURCE_ID },
            },
          );
        }
      } catch {
        // No earlier values, these changes wait for the hourly samples.
      }
    }
    const balances = poolBalances(ctx, providers, height, options);
    await Promise.all([gas, fullness]);
    disagreed.push(...feeNotes.filter((note) => !/ 0 of \d+ answered$/.test(note)));

    const out: Reading[] = [...values].map(([key, { value, note }]) => {
      const sources = namesOf(key);
      const reading: Reading = { key, value, source: agreedSource(sources, height), sources };
      if (note) reading.note = note;
      return reading;
    });
    const read = await balances;
    return {
      readings: out,
      failed,
      disagreed,
      earlier,
      ...(read ? { balances: read } : {}),
    };
  },
};

const WEI_PER_ETC = 10n ** 18n;

export const etcOfWei = (hex: string): number =>
  Number((BigInt(hex) * 1000n + WEI_PER_ETC / 2n) / WEI_PER_ETC) / 1000;

async function poolBalances(
  ctx: SourceContext,
  providers: Provider[],
  height: number,
  options: { name: (p: Provider) => string },
): Promise<{ values: Record<string, number>; source: LiveSource } | undefined> {
  const addresses = balanceAddresses(ctx.previous?.pools);
  if (addresses.length === 0) return;
  const notes: string[] = [];
  const by = new Set<Provider>();
  const values: Record<string, number> = {};
  await Promise.all(
    addresses.map(async (address) => {
      const agreed = await quorumRead(
        providers,
        async (p) => {
          const wei = await rpcCall(ctx, p.endpoint, "eth_getBalance", [address, hexTag(height)]);
          if (typeof wei !== "string" || !/^0x[0-9a-f]+$/i.test(wei))
            throw new Error("not a balance");
          return wei.toLowerCase();
        },
        { ...options, notes, same: (a, b) => a === b, what: `balance ${address}` },
      );
      if (!agreed) return;
      values[address] = etcOfWei(agreed.value);
      for (const a of agreed.answers) by.add(a.by);
    }),
  );
  if (Object.keys(values).length === 0) return;
  const named = providers.filter((p) => by.has(p)).map((p) => p.source);
  return { values, source: agreedSource(named, height) };
}
