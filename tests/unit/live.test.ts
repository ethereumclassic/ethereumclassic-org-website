import { describe, expect, test } from "vitest";
import { collect as collectPaced } from "../../src/live/collect";
import { issuedSupply, SUPPLY_CAP } from "../../src/live/derive";
import { poolNodes } from "../../src/live/readers/mempool";
import { DOC_KEY, type DocStore, serve as servePaced } from "../../src/live/serve";
import { rpcEndpoints, rpcSource } from "../../src/live/sources";
import twoMinersSolo from "../fixtures/live/2miners-solo-stats.json";
import twoMiners from "../fixtures/live/2miners-stats.json";
import blocksPage from "../fixtures/live/blockscout-blocks.json";
import heroMiners from "../fixtures/live/herominers-stats.json";
import { hangUntilAbort, jsonResponse } from "./live-helpers";

const collect: typeof collectPaced = (options = {}) =>
  collectPaced({ archiveGapMs: 0, poolRetryMs: 0, ...options });
const serve: typeof servePaced = (store, options) =>
  servePaced(store, { archiveGapMs: 0, poolRetryMs: 0, ...options });

const NOW = new Date("2026-10-27T12:00:00Z");
const now = () => NOW;

const hex = (n: number | bigint) => `0x${n.toString(16)}`;
const HEAD = 25_617_409;

interface Mock {
  coingecko?: boolean;
  blockscout?: boolean;
  etcnodes?: boolean;
  rpc?: Record<string, number>;
  hang?: boolean;
  hangRpc?: string[];
  blockscoutDown?: string[];
  poolSize?: number | null;
  slowBefore?: { height: number; seconds: number };
  difficultyAt?: (height: number) => number;
  gasPriceWei?: number;
  gasUsedRatio?: number[];
  feeHistoryCap?: number;
  feeHistoryRefuseOver?: number;
  headGasUsed?: number;
  daily?: (date: string) => number | "approx" | undefined;
}

function timeAt(height: number, slow?: Mock["slowBefore"]) {
  if (!slow) return height * 13;
  return height <= slow.height
    ? height * slow.seconds
    : slow.height * slow.seconds + (height - slow.height) * 13;
}

const allRpc = Object.fromEntries(rpcEndpoints.map((e) => [e, HEAD]));
const inOrder = () => 0.999999;
const firstThree = rpcEndpoints.slice(0, 3).map((e) => rpcSource(e));

function mockFetch(mock: Mock): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const json = (body: unknown) => jsonResponse(body);
    if (mock.hang || mock.hangRpc?.includes(url)) return hangUntilAbort(init);
    if (url.startsWith("https://api.coingecko.com/")) {
      if (!mock.coingecko) return new Response("rate limited", { status: 429 });
      return json([
        {
          id: "ethereum-classic",
          current_price: 7.53,
          market_cap: 1.19e9,
          price_change_percentage_24h: -0.5,
          market_cap_change_24h: -1e7,
        },
      ]);
    }
    if (url.startsWith("https://etc.blockscout.com/")) {
      if (!mock.blockscout) throw new TypeError("fetch failed");
      if (mock.blockscoutDown?.some((part) => url.includes(part)))
        return new Response("down", { status: 502 });
      if (url.includes("/api/v2/blocks")) return json(blocksPage);
      if (url.includes("/api/v2/stats"))
        return json({
          coin_price: "7.50",
          coin_price_change_percentage: -1.35,
          market_cap: "1192837549.52",
          total_blocks: String(HEAD - 200),
        });
      if (url.includes("/stats-service/api/v1/lines/newTxns")) {
        const query = new URL(url).searchParams;
        const dates = [query.get("from"), query.get("to")] as string[];
        return json({
          chart: dates.flatMap((date) => {
            const value = mock.daily?.(date);
            if (value === undefined) return [];
            return value === "approx"
              ? [{ date, date_to: date, value: "100", is_approximate: true }]
              : [{ date, date_to: date, value: String(value) }];
          }),
        });
      }
      if (url.includes("/stats-service/"))
        return json({
          counters: [
            { id: "averageBlockTime", value: "13.8" },
            { id: "newTxns24h", value: "9813" },
          ],
        });
    }
    if (url === "https://etc.2miners.com/api/stats") return json(twoMiners);
    if (url === "https://solo-etc.2miners.com/api/stats") return json(twoMinersSolo);
    if (url === "https://etc.herominers.com/api/stats") return json(heroMiners);
    if (url === "https://api.etcnodes.org/peers") {
      if (!mock.etcnodes) return new Response("down", { status: 502 });
      return json([
        { id: "a", name: "CoreGeth/v1.12.23-stable/linux-amd64", ip_info: { countryCode: "NL" } },
        { id: "b", name: "CoreGeth/v1.12.20-stable/linux-amd64", ip_info: { countryCode: "US" } },
        { id: "b", name: "CoreGeth/v1.12.20-stable/linux-amd64", ip_info: { countryCode: "US" } },
        { id: "c", name: "besu/v25.11.0/linux-x86_64", ip_info: { countryCode: "NL" } },
        { id: "d", name: "Nethermind/v1.39.1/linux-x64" },
        { id: "e", name: "deadbrain corp./v1.0" },
      ]);
    }
    const isPool = String(init?.body).includes("txpool_status");
    if (isPool && poolNodes.includes(url) && mock.rpc && mock.poolSize !== null)
      return json({ result: { pending: hex(mock.poolSize ?? 20), queued: "0x0" } });
    const head = mock.rpc?.[url];
    if (head !== undefined) {
      const body = JSON.parse(String(init?.body)) as {
        method: string;
        params: [string, boolean | string];
      };
      const rpc = (result: unknown) => json({ jsonrpc: "2.0", id: 1, result });
      if (body.method === "eth_chainId") return rpc(hex(61));
      if (body.method === "eth_blockNumber") return rpc(hex(head));
      if (body.method === "eth_getBalance") return rpc(hex(1_234_500_000_000_000_000_000n));
      if (body.method === "eth_gasPrice") return rpc(hex(mock.gasPriceWei ?? 1_000_000_000));
      if (body.method === "eth_feeHistory") {
        const ratios = mock.gasUsedRatio;
        const asked = Number(body.params[0]);
        if (!ratios || (mock.feeHistoryRefuseOver && asked > mock.feeHistoryRefuseOver))
          return json({ jsonrpc: "2.0", id: 1, error: { code: -32601, message: "not found" } });
        const newest = body.params[1] === "latest" ? head : Number(body.params[1]);
        const count = Math.min(asked, mock.feeHistoryCap ?? 1024);
        const oldest = newest - count + 1;
        return rpc({
          oldestBlock: hex(oldest),
          gasUsedRatio: Array.from(
            { length: count },
            (_, i) => ratios[(oldest + i) % ratios.length] as number,
          ),
        });
      }
      const tag = body.params[0];
      const number = tag === "latest" ? head : Number(tag);
      return rpc({
        number: hex(number),
        hash: hex(number * 7919 + 1),
        timestamp: hex(1_700_000_000 + timeAt(number, mock.slowBefore)),
        difficulty: hex(mock.difficultyAt?.(number) ?? 2_600_000_000_000_000),
        totalDifficulty: hex(26_597_916_787_349_354_000_000n),
        gasLimit: hex(8_000_000),
        gasUsed: hex(Math.round((number === head ? (mock.headGasUsed ?? 0) : 0) * 8_000_000)),
      });
    }
    throw new TypeError(`unmocked ${url}`);
  }) as typeof fetch;
}

const everything: Mock = { coingecko: true, blockscout: true, etcnodes: true, rpc: allRpc };

describe("collect", () => {
  test("reads every source and gives each figure a source and fetch time", async () => {
    const doc = await collect({ fetch: mockFetch(everything), now, random: inOrder });
    expect(doc.failed).toEqual([]);
    expect(doc.disagreed).toBeUndefined();
    expect(doc.generatedAt).toBe(NOW.toISOString());
    const f = doc.figures;
    expect(f.priceUsd).toMatchObject({ value: 7.53, source: { id: "coingecko" } });
    expect(f.height).toMatchObject({ value: HEAD, source: { id: "rpc" }, sources: firstThree });
    expect(f.height?.source.name).toBe(firstThree.map((s) => s.name).join(", "));
    expect(f.hashrate?.sources).toEqual(firstThree);
    expect(f.priceUsd?.sources).toBeUndefined();
    expect(f.blockTime?.value).toBe(13);
    expect(f.hashrate?.value).toBeCloseTo(2_600_000_000_000_000 / 13);
    expect(f.totalDifficulty?.value).toBeCloseTo(2.6597916787349354e22, -8);
    expect(f.supply).toMatchObject({ value: issuedSupply(HEAD), source: { id: "ecip-1017" } });
    expect(f.supplyCapShare?.value).toBeCloseTo((issuedSupply(HEAD) / SUPPLY_CAP) * 100);
    expect(f.transactions24h?.value).toBe(9813);
    expect(f.nodes).toMatchObject({
      value: 5,
      breakdown: { "core-geth": 2, besu: 1, nethermind: 1 },
      source: { id: "etcnodes" },
    });
    expect(f.nodeCountries).toMatchObject({ value: 2, breakdown: { NL: 2, US: 1 } });
    expect(f.nodeVersions).toMatchObject({
      value: 4,
      breakdown: {
        "core-geth/v1.12.23": 1,
        "core-geth/v1.12.20": 1,
        "besu/v25.11.0": 1,
        "nethermind/v1.39.1": 1,
      },
    });
    expect(f.era?.value).toBe(6);
    expect(f.blocksToNextEra?.value).toBe(30_000_001 - HEAD);
    expect(f.daysToNextEra?.value).toBe(Math.round(((30_000_001 - HEAD) * 13) / 86_400));
    expect(f.blockReward?.value).toBeCloseTo(1.6384);
    expect(f.daysSinceGenesis?.value).toBe(4106);
    for (const figure of Object.values(f)) {
      expect(figure.source.url).toMatch(/^https:\/\//);
      expect(Number.isNaN(Date.parse(figure.fetchedAt))).toBe(false);
      expect(figure.stale).toBeUndefined();
    }
  });

  test("falls back to the next source for a figure", async () => {
    const doc = await collect({
      fetch: mockFetch({ ...everything, coingecko: false, rpc: {} }),
      now,
      random: inOrder,
    });
    expect(doc.failed).toEqual(["rpc", ...rpcEndpoints.map((e) => rpcSource(e).id), "coingecko"]);
    expect(doc.figures.priceUsd).toMatchObject({ value: 7.5, source: { id: "blockscout" } });
    expect(doc.figures.height).toBeUndefined();
    expect(doc.figures.blockTime?.value).toBe(13.8);
    expect(doc.figures.hashrate).toBeUndefined();
  });

  test("keeps the last good value, flagged stale, when every source fails", async () => {
    const earlier = new Date("2026-10-27T11:50:00Z");
    const previous = await collect({ fetch: mockFetch(everything), now: () => earlier });
    const doc = await collect({ fetch: mockFetch({}), now, previous });
    expect(doc.failed).toEqual(
      expect.arrayContaining(["blockscout", "coingecko", "etcnodes", "rpc"]),
    );
    expect(doc.figures.priceUsd).toMatchObject({
      value: 7.53,
      stale: true,
      fetchedAt: earlier.toISOString(),
    });
    expect(doc.figures.hashrate?.stale).toBe(true);
    expect(doc.figures.era).toMatchObject({ value: 6, stale: true });
    expect(doc.figures.nodes?.breakdown).toEqual({ "core-geth": 2, besu: 1, nethermind: 1 });
    expect(doc.figures.daysSinceGenesis?.stale).toBeUndefined();
  });

  test("two RPC endpoints that disagree keep the last height, flagged stale", async () => {
    const [first, second] = rpcEndpoints as [string, string];
    const earlier = new Date("2026-10-27T11:50:00Z");
    const previous = await collect({ fetch: mockFetch(everything), now: () => earlier });
    const doc = await collect({
      fetch: mockFetch({ ...everything, rpc: { [first]: HEAD + 10_000, [second]: HEAD + 5 } }),
      now,
      previous,
    });
    expect(doc.failed).toContain("rpc");
    expect(doc.disagreed?.join()).toContain("height no agreement among");
    expect(doc.figures.height).toMatchObject({ value: HEAD, stale: true });
    expect(doc.figures.era?.stale).toBe(true);
  });
});

function memoryStore(initial?: unknown) {
  const data = new Map<string, unknown>();
  if (initial !== undefined) data.set(DOC_KEY, initial);
  const writes: unknown[] = [];
  const store: DocStore = {
    get: async (key) => data.get(key) ?? null,
    setJSON: async (key, value) => {
      if (key === DOC_KEY) writes.push(value);
      data.set(key, value);
    },
  };
  return { store, writes, data };
}

describe("functions", () => {
  test("serve answers from the store with cache headers and no fetch", async () => {
    const stored = await collect({ fetch: mockFetch(everything), now });
    const { store, writes } = memoryStore(stored);
    const response = await serve(store, {
      write: true,
      now,
      fetch: () => {
        throw new Error("no fetch expected");
      },
    });
    expect(response.status).toBe(200);
    expect(response.headers.get("netlify-cdn-cache-control")).toContain("s-maxage=600");
    expect(response.headers.get("cache-control")).toBe("public, max-age=60");
    expect(await response.json()).toEqual(stored);
    expect(writes).toHaveLength(0);
  });
});
