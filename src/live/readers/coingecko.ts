import type { LiveSource } from "../types";
import {
  DAY_MS,
  type EarlierReading,
  getJson,
  num,
  readings,
  record,
  type SourceReader,
} from "./http";

export const coingecko: LiveSource = {
  id: "coingecko",
  name: "CoinGecko",
  url: "https://www.coingecko.com/en/coins/ethereum-classic",
};

export const coingeckoReader: SourceReader = {
  id: coingecko.id,
  async read(ctx) {
    const body = await getJson(
      ctx,
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=ethereum-classic",
    );
    const etc = record(Array.isArray(body) ? body[0] : undefined);
    const cap = num(etc.market_cap);
    const capChange = num(etc.market_cap_change_24h);
    const at = ctx.now ?? new Date();
    const earlier: EarlierReading[] =
      cap !== undefined && capChange !== undefined
        ? [
            {
              key: "marketCapUsd",
              value: cap - capChange,
              at: new Date(at.getTime() - DAY_MS).toISOString(),
              source: { ...coingecko, name: "CoinGecko's 24 h market cap change" },
              basis: { marketCapUsd: coingecko.id },
            },
          ]
        : [];
    return {
      readings: readings(coingecko, {
        priceUsd: etc.current_price,
        priceChange24h: etc.price_change_percentage_24h,
        marketCapUsd: cap,
      }),
      failed: [],
      earlier,
    };
  },
};
