// Only keyless APIs whose pages allow this use (2Miners, HeroMiners). K1Pool, Kryptex, Cruxpool
// and WoolyPooly disallow it, F2Pool and AntPool need keys, miningpoolstats.stream is all rights
// reserved.

import type { LiveSource } from "../types";
import { getJson, num, record, type SourceReader } from "./http";

export interface PoolApi {
  id: string;
  source: LiveSource;
  urls: string[];
  hashrate: (body: unknown) => number | undefined;
}

export const poolApis: PoolApi[] = [
  {
    id: "2miners",
    source: { id: "pool:2miners", name: "2Miners API", url: "https://etc.2miners.com/" },
    urls: ["https://etc.2miners.com/api/stats", "https://solo-etc.2miners.com/api/stats"],
    hashrate: (body) => num(record(body).hashrate),
  },
  {
    id: "herominers",
    source: { id: "pool:herominers", name: "HeroMiners API", url: "https://etc.herominers.com/" },
    urls: ["https://etc.herominers.com/api/stats"],
    hashrate: (body) => {
      const pool = record(record(body).pool);
      const prop = num(pool.hashrate);
      return prop === undefined ? undefined : prop + (num(pool.soloHashrate) ?? 0);
    },
  },
];

export const poolApisReader: SourceReader = {
  id: "pool-apis",
  async read(ctx) {
    const failed: string[] = [];
    const reported: Record<string, { value: number; source: LiveSource }> = {};
    await Promise.all(
      poolApis.map(async (api) => {
        try {
          const values = await Promise.all(
            api.urls.map(async (url) => api.hashrate(await getJson(ctx, url))),
          );
          if (values.some((v) => v === undefined || v < 0)) throw new Error("no hashrate");
          reported[api.id] = {
            value: (values as number[]).reduce((a, b) => a + b, 0),
            source: api.source,
          };
        } catch {
          failed.push(api.source.id);
        }
      }),
    );
    if (Object.keys(reported).length === 0) throw new Error("no pool API answered");
    return { readings: [], failed, reported };
  },
};
