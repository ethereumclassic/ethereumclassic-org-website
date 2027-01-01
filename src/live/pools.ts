// Pools are identified by coinbase address, from block extra data and pool pages. F2Pool tags
// nothing: its address is matched by miningpoolstats.stream blocks, share and payout sweep.

import { addWaits, type BlockWaits, parseWaits } from "./block-waits";
import { isRecord, type LiveSource, type PoolRow, type PoolStatus } from "./types";

export interface KnownPool {
  id: string;
  name: string;
}

export const poolAddresses: Record<string, KnownPool> = {
  "0x406177b983c28eb720827985ef5953e8430d4e95": { id: "f2pool", name: "F2Pool" },
  "0x3ed06473cb75744b4196af5e0b631f1a58bf6ed8": { id: "2miners", name: "2Miners" },
  "0x5ae3d4b684e7359cb75f144c195a61520d998379": { id: "2miners", name: "2Miners" },
  "0x79ef7a976cc5711d651af1d16f469b485be4c188": { id: "k1pool", name: "K1Pool" },
  "0x6f093829c3a16b801f8b67299cc03c1077a4ba75": { id: "k1pool", name: "K1Pool" },
  "0xfad4a236c87880035497043f24ea58d73c3e50de": { id: "gtpool", name: "GTPool" },
  "0x66b64504341874105e989d9a9402d8e2350d48fa": { id: "kryptexpool", name: "Kryptex Pool" },
  "0x981217f3fcc2cd5128e01bcffaa14f0c7e729bdc": { id: "antpool", name: "AntPool" },
  "0xd5c6ecd40e1237f30a466023d935e8fc8bf6ce2d": { id: "coolpool", name: "CoolPool" },
  "0x0992f223b1d94403c4055c7ec2c6a8c648d49a11": { id: "coolpool", name: "CoolPool" },
  "0xbcf9af410cf09bdf81a73fe5def32457b0e469ac": { id: "herominers", name: "HeroMiners" },
  "0xc7ea38218beb2b28f2221ae88ba90c5c94d1277d": { id: "baikalmine", name: "BaikalMine" },
  "0x2f7cc3e6a842c591ec57a7079dfb6db2365b5b0f": { id: "baikalmine", name: "BaikalMine" },
  "0x2b2c7660a665fe35feaa47317a8bd95f543c188d": { id: "molepool", name: "Molepool" },
  "0x7d23ca0642456def51c4aecb3ed64b0fdc63ec6b": { id: "molepool", name: "Molepool" },
  "0x2021f0afb70029528a0a6bc0a054d82dc371fa73": { id: "666pool", name: "666pool" },
  "0x8b167bee2a5135b23c52550098ef39a47a0e3de9": { id: "btc-com", name: "CloverPool" },
  "0xd306153d4a973694d60d25a7fffde13f2c0f606b": { id: "okminer", name: "OKMINER" },
  "0x9b8b8963a73ea2a3a89dc0e10cca0bc375bfd349": { id: "kardanpool", name: "KardanPool" },
  "0x8e46ea42a22ce335c5c2915b42274b0ea2eadc93": { id: "woolypooly", name: "WoolyPooly" },
  "0xd4b409b5d9323452d6db944c5c4082b0d728b149": { id: "crazypool", name: "CrazyPool" },
  "0xa8b7b46c140aa6b4b491cc71446401faaca307b2": { id: "pool2mine", name: "pool2mine" },
};

export const WINDOW_MS = 24 * 3_600_000;
export const COLD_PAGES = 20;
export const WARM_PAGES = 12;
export const POOL_OTHER_SHARE = 1;
export const MAX_BALANCES = 8;

export const blockscoutBlocks: LiveSource = {
  id: "blockscout:blocks",
  name: "Block list from Blockscout and public nodes",
  url: "https://etc.blockscout.com/blocks",
};

export interface TallyBucket {
  hour: string;
  from: number;
  to: number;
  fromAt: string;
  toAt: string;
  miners: Record<string, number>;
}

export interface PoolTally {
  version: 1;
  head: number;
  buckets: TallyBucket[];
  waits?: BlockWaits;
}

export interface Block {
  height: number;
  timestamp: string;
  miner: string;
}

export const emptyTally = (): PoolTally => ({ version: 1, head: 0, buckets: [] });

const isCount = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
const isIso = (v: unknown): v is string => typeof v === "string" && !Number.isNaN(Date.parse(v));

export function parseTally(raw: unknown): PoolTally {
  if (!isRecord(raw) || raw.version !== 1 || !isCount(raw.head) || !Array.isArray(raw.buckets))
    return emptyTally();
  const buckets: TallyBucket[] = [];
  for (const b of raw.buckets) {
    if (!isRecord(b) || !isIso(b.hour) || !isCount(b.from) || !isCount(b.to)) continue;
    if (!isIso(b.fromAt) || !isIso(b.toAt) || !isRecord(b.miners)) continue;
    const miners = Object.fromEntries(
      Object.entries(b.miners).filter(
        (e): e is [string, number] => /^0x[0-9a-f]{40}$/.test(e[0]) && isCount(e[1]),
      ),
    );
    buckets.push({ hour: b.hour, from: b.from, to: b.to, fromAt: b.fromAt, toAt: b.toAt, miners });
  }
  buckets.sort((a, b) => a.hour.localeCompare(b.hour));
  const waits = parseWaits(raw.waits);
  return { version: 1, head: raw.head, buckets, ...(waits ? { waits } : {}) };
}

const hourOf = (iso: string) => `${iso.slice(0, 13)}:00:00.000Z`;

/**
 * A head more than a day of blocks above the chain's means the tally is not this chain's, and it
 * starts again.
 */
export function addBlocks(tally: PoolTally, blocks: readonly Block[], now: Date): PoolTally {
  const top = Math.max(0, ...blocks.map((b) => b.height));
  const start = tally.head > top + 7000 ? emptyTally() : tally;
  const buckets = new Map(start.buckets.map((b) => [b.hour, { ...b, miners: { ...b.miners } }]));
  let head = start.head;
  for (const block of [...blocks].sort((a, b) => a.height - b.height)) {
    if (block.height <= head) continue;
    const hour = hourOf(new Date(block.timestamp).toISOString());
    const at = new Date(block.timestamp).toISOString();
    const bucket = buckets.get(hour) ?? {
      hour,
      from: block.height,
      to: block.height,
      fromAt: at,
      toAt: at,
      miners: {},
    };
    if (block.height < bucket.from) [bucket.from, bucket.fromAt] = [block.height, at];
    if (block.height > bucket.to) [bucket.to, bucket.toAt] = [block.height, at];
    const miner = block.miner.toLowerCase();
    bucket.miners[miner] = (bucket.miners[miner] ?? 0) + 1;
    buckets.set(hour, bucket);
    head = Math.max(head, block.height);
  }
  const oldest = now.getTime() - WINDOW_MS - 3_600_000;
  const waits = addWaits(start.waits, blocks, now);
  return {
    version: 1,
    head,
    buckets: [...buckets.values()]
      .filter((b) => Date.parse(b.hour) >= oldest)
      .sort((a, b) => a.hour.localeCompare(b.hour)),
    ...(waits ? { waits } : {}),
  };
}

export const shortAddress = (address: string) => `${address.slice(0, 6)}…${address.slice(-4)}`;

export function poolShares(
  tally: PoolTally,
  now: Date,
  fetchedAt: string,
  networkHashrate?: number,
  known: Record<string, KnownPool> = poolAddresses,
): PoolStatus | undefined {
  const since = now.getTime() - WINDOW_MS;
  const inWindow = tally.buckets.filter((b) => Date.parse(b.hour) + 3_600_000 > since);
  const counts = new Map<string, number>();
  for (const b of inWindow)
    for (const [miner, n] of Object.entries(b.miners))
      counts.set(miner, (counts.get(miner) ?? 0) + n);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const first = inWindow[0];
  const last = inWindow.at(-1);
  if (total === 0 || !first || !last) return;
  const share = (n: number) => (n / total) * 100;
  const rows = new Map<string, PoolRow>();
  const other = { blocks: 0, share: 0, addresses: 0 };
  for (const [address, n] of counts) {
    const pool = known[address];
    if (!pool && share(n) < POOL_OTHER_SHARE) {
      other.blocks += n;
      other.addresses += 1;
      continue;
    }
    const key = pool?.id ?? address;
    const row = rows.get(key) ?? {
      ...(pool ? { id: pool.id } : {}),
      name: pool?.name ?? shortAddress(address),
      addresses: pool ? Object.keys(known).filter((a) => known[a]?.id === pool.id) : [address],
      blocks: 0,
      share: 0,
    };
    row.blocks += n;
    rows.set(key, row);
  }
  const pools = [...rows.values()]
    .map((row) => {
      const s = share(row.blocks);
      const out: PoolRow = { ...row, addresses: row.addresses.sort(), share: s };
      if (networkHashrate !== undefined && Number.isFinite(networkHashrate))
        out.hashrate = (networkHashrate * s) / 100;
      return out;
    })
    .sort((a, b) => b.blocks - a.blocks || a.name.localeCompare(b.name));
  const status: PoolStatus = {
    source: blockscoutBlocks,
    fetchedAt,
    window: { blocks: total, from: first.from, to: last.to, fromAt: first.fromAt, toAt: last.toAt },
    pools,
  };
  if (other.blocks > 0) status.other = { ...other, share: share(other.blocks) };
  return status;
}

export function balanceAddresses(previous?: PoolStatus): string[] {
  if (!previous || previous.pools.length === 0) return [...new Set(Object.keys(poolAddresses))];
  return previous.pools
    .slice(0, MAX_BALANCES)
    .flatMap((p) => p.addresses)
    .slice(0, MAX_BALANCES * 2);
}

export function withPoolFigures(
  status: PoolStatus,
  balances: { values: Record<string, number>; source: LiveSource; fetchedAt: string } | undefined,
  reported: Record<string, { value: number; source: LiveSource; fetchedAt: string }>,
  previous?: PoolStatus,
): PoolStatus {
  const before = new Map(previous?.pools.map((p) => [p.id ?? p.addresses.join(","), p]));
  const stale = <T extends object>(f: T | undefined) =>
    f ? { ...f, stale: true as const } : undefined;
  return {
    ...status,
    pools: status.pools.map((row) => {
      const out: PoolRow = { ...row };
      const last = before.get(row.id ?? row.addresses.join(","));
      const values = row.addresses.map((a) => balances?.values[a]);
      if (balances && values.every((v) => v !== undefined))
        out.balance = {
          value: (values as number[]).reduce((a, b) => a + b, 0),
          source: balances.source,
          fetchedAt: balances.fetchedAt,
        };
      else if (last?.balance) out.balance = stale(last.balance);
      const own = row.id ? reported[row.id] : undefined;
      if (own) out.reported = own;
      else if (last?.reported) out.reported = stale(last.reported);
      return out;
    }),
  };
}
