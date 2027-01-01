import { endedDays, longestWait } from "../block-waits";
import {
  addBlocks,
  type Block,
  blockscoutBlocks,
  COLD_PAGES,
  emptyTally,
  WARM_PAGES,
} from "../pools";
import { headerBlocks } from "./headers";
import { getJson, num, type Reading, record, type SourceReader } from "./http";

const BLOCKS_URL = "https://etc.blockscout.com/api/v2/blocks?type=block";

export function readBlockPage(raw: unknown): { blocks: Block[]; next?: number } {
  const page = record(raw);
  const items = Array.isArray(page.items) ? page.items.map(record) : [];
  const blocks = items.flatMap((item) => {
    const height = num(item.height);
    const miner = record(item.miner).hash;
    const at = typeof item.timestamp === "string" ? Date.parse(item.timestamp) : Number.NaN;
    if (height === undefined || typeof miner !== "string" || !/^0x[0-9a-fA-F]{40}$/.test(miner))
      return [];
    if (Number.isNaN(at)) return [];
    return [{ height, miner: miner.toLowerCase(), timestamp: new Date(at).toISOString() }];
  });
  const next = num(record(page.next_page_params).block_number);
  return next === undefined ? { blocks } : { blocks, next };
}

export const poolsReader: SourceReader = {
  id: "pools",
  async read(ctx) {
    const tally = ctx.poolTally ?? emptyTally();
    const failed: string[] = [];
    let blocks: Block[] = [];
    if (tally.head === 0 && ctx.coldBlocks) blocks = await headerBlocks(ctx, 0, ctx.coldBlocks);
    const listed = tally.head > 0 ? WARM_PAGES : COLD_PAGES;
    const pages = blocks.length > 0 ? 0 : listed;
    let url = BLOCKS_URL;
    for (let i = 0; i < pages; i++) {
      let page: { blocks: Block[]; next?: number };
      try {
        page = readBlockPage(await getJson(ctx, url));
      } catch (error) {
        const own = ctx.poolTally
          ? await headerBlocks(ctx, tally.head, WARM_PAGES * 50).catch(() => undefined)
          : undefined;
        if (i === 0 && !own?.length) throw error;
        if (own?.length) blocks = own;
        failed.push(blockscoutBlocks.id);
        break;
      }
      blocks.push(...page.blocks);
      const lowest = Math.min(...page.blocks.map((b) => b.height));
      if (page.blocks.length === 0 || lowest <= tally.head + 1 || page.next === undefined) break;
      url = `${BLOCKS_URL}&block_number=${page.next}&items_count=50`;
    }
    if (blocks.length === 0) throw new Error("Blockscout listed no blocks");
    const now = ctx.now ?? new Date();
    const poolTally = addBlocks(tally, blocks, now);
    const longest = longestWait(poolTally.waits, now);
    const readings: Reading[] =
      longest === undefined
        ? []
        : [
            {
              key: "blockTimeMax",
              value: longest,
              source: blockscoutBlocks,
              note: "The longest gap between the timestamps of two consecutive blocks in the last 24 hours",
              days: endedDays(poolTally.waits?.days ?? [], now),
            },
          ];
    return { readings, failed, poolTally };
  },
};
