import type { FigureKey, LiveFigure, LiveFigures, LiveSource } from "./types";

/** ECIP-1017 cuts the block reward by a fifth every 5,000,000 blocks. */
export const ERA_LENGTH = 5_000_000;
export const ERA1_REWARD = 5;
/** Supply limit under ECIP-1017, as ethereumclassic.org has always stated it. */
export const SUPPLY_CAP = 210_700_000;
/** Ethereum's terminal total difficulty, the cumulative work it froze at, 58.75 ZH. */
export const ETH_FROZEN_WORK = 5.875e22;
export const GENESIS_TIME = "2015-07-30T15:26:28Z";

export const genesisSource: LiveSource = {
  id: "genesis",
  name: "Block 1",
  url: "https://etc.blockscout.com/block/1",
};

export const eraOf = (height: number) => Math.floor(Math.max(height - 1, 0) / ERA_LENGTH) + 1;

export const blocksToNextEra = (height: number) => eraOf(height) * ERA_LENGTH + 1 - height;

export const FALLBACK_BLOCK_TIME = 13;

export const daysToNextEra = (blocks: number, blockTime: number) =>
  Math.round((blocks * blockTime) / 86_400);

/** Rounded to 8 decimals, so era 3 reads 3.2 and not 3.2000000000000006. */
export const eraReward = (era: number) => Math.round(ERA1_REWARD * 0.8 ** (era - 1) * 1e8) / 1e8;

/** Genesis allocation over 8,893 accounts, summed from the genesis balances in BigQuery. */
export const GENESIS_SUPPLY = 72_009_990.49948;
export const SUPPLY_ANCHOR_BLOCK = 25_630_013;
/**
 * Uncle rewards plus nephew bonuses for blocks 1 to SUPPLY_ANCHOR_BLOCK, summed from the reward
 * traces in BigQuery.
 */
export const SUPPLY_ANCHOR_UNCLES = 1_611_313.58145;
/** Uncles per block in era 6 up to the anchor block. */
export const UNCLE_RATE = 26_018 / 630_013;
/** Since era 2 an uncle earns 1/32 of the block reward and the block that includes it another 1/32. */
export const UNCLE_SHARE = (UNCLE_RATE * 2) / 32;

export const supplySource: LiveSource = {
  id: "ecip-1017",
  name: `Genesis allocation plus ECIP-1017 rewards to this block, uncles counted in BigQuery to block ${SUPPLY_ANCHOR_BLOCK.toLocaleString("en-US")}`,
  url: "https://ecips.ethereumclassic.org/ECIPs/ecip-1017",
};

export function blockRewardsTo(height: number): number {
  let total = 0;
  for (let era = 1; (era - 1) * ERA_LENGTH < height; era++) {
    const blocks = Math.min(height, era * ERA_LENGTH) - (era - 1) * ERA_LENGTH;
    total += blocks * eraReward(era);
  }
  return total;
}

export function issuedSupply(height: number): number {
  const uncles =
    SUPPLY_ANCHOR_UNCLES +
    UNCLE_SHARE * (blockRewardsTo(height) - blockRewardsTo(SUPPLY_ANCHOR_BLOCK));
  return GENESIS_SUPPLY + blockRewardsTo(height) + uncles;
}

export const daysSince = (now: Date) =>
  Math.floor((now.getTime() - Date.parse(GENESIS_TIME)) / 86_400_000);

function from(inputs: LiveFigure[], value: number, source?: LiveSource): LiveFigure | undefined {
  if (inputs.length === 0 || !Number.isFinite(value)) return;
  const oldest = inputs.reduce((a, b) =>
    Date.parse(b.fetchedAt) < Date.parse(a.fetchedAt) ? b : a,
  );
  const figure: LiveFigure = {
    value,
    source: source ?? (inputs[0] as LiveFigure).source,
    fetchedAt: oldest.fetchedAt,
  };
  const providers = new Map(inputs.flatMap((f) => f.sources ?? []).map((s) => [s.id, s]));
  if (!source && providers.size > 0) {
    figure.sources = [...providers.values()];
    figure.source = { ...figure.source, name: figure.sources.map((s) => s.name).join(", ") };
  }
  if (inputs.some((f) => f.stale)) figure.stale = true;
  return figure;
}

export function derive(figures: LiveFigures, now: Date): LiveFigures {
  const out: LiveFigures = { ...figures };
  const set = (key: FigureKey, figure: LiveFigure | undefined) => {
    if (figure) out[key] = figure;
  };
  const { height, difficulty, blockTime, totalDifficulty } = figures;
  if (difficulty && blockTime && blockTime.value > 0)
    set("hashrate", from([difficulty, blockTime], difficulty.value / blockTime.value));
  if (height) {
    const era = eraOf(height.value);
    set("era", from([height], era));
    const blocks = blocksToNextEra(height.value);
    set("blocksToNextEra", from([height], blocks));
    const time = blockTime && blockTime.value > 0 ? blockTime : undefined;
    set(
      "daysToNextEra",
      time
        ? from([height, time], daysToNextEra(blocks, time.value))
        : from([height], daysToNextEra(blocks, FALLBACK_BLOCK_TIME)),
    );
    set("blockReward", from([height], eraReward(era)));
    // Computed, not read. Blockscout's coin supply is CoinGecko's circulating supply, which
    // differs from the issued total and can stay frozen for weeks.
    set("supply", from([height], issuedSupply(height.value), supplySource));
  }
  const supply = out.supply;
  if (supply) set("supplyCapShare", from([supply], (supply.value / SUPPLY_CAP) * 100));
  if (totalDifficulty)
    set(
      "workShareOfEthFreeze",
      from([totalDifficulty], (totalDifficulty.value / ETH_FROZEN_WORK) * 100),
    );
  set("daysSinceGenesis", {
    value: daysSince(now),
    source: genesisSource,
    fetchedAt: now.toISOString(),
  });
  return out;
}
