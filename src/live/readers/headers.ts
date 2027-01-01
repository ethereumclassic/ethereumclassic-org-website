// A run of headers counts only when each block names the one before it as its parent, so a node
// cannot leave one out or mix two chains unseen.

import type { Block } from "../pools";
import { num, record, type SourceContext } from "./http";

/** Nodes that take a batch of calls, with the most each takes at once. etcdesktop refuses 50. */
export const headerNodes = [
  { url: "https://etc.etcdesktop.com", batch: 25 },
  { url: "https://rpc.etcmc.xyz", batch: 20 },
];
const WORKERS = 4;

type Call = { method: string; params: unknown[] };

async function batch(ctx: SourceContext, url: string, calls: Call[]): Promise<unknown[]> {
  const response = await ctx.fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(calls.map((c, id) => ({ jsonrpc: "2.0", id, ...c }))),
    signal: AbortSignal.timeout(ctx.timeoutMs),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const body = await response.json();
  if (!Array.isArray(body)) throw new Error(`${url} did not take a batch`);
  const byId = new Map(body.map(record).map((r) => [r.id, r.result]));
  return calls.map((_, id) => byId.get(id));
}

interface Linked extends Block {
  hash: string;
  parent: string;
}

function readHeader(raw: unknown, height: number): Linked {
  const h = record(raw);
  const time = num(h.timestamp);
  const { miner, hash, parentHash } = h;
  if (
    num(h.number) !== height ||
    time === undefined ||
    typeof miner !== "string" ||
    typeof hash !== "string" ||
    typeof parentHash !== "string"
  )
    throw new Error(`no block ${height}`);
  return {
    height,
    timestamp: new Date(time * 1000).toISOString(),
    miner: miner.toLowerCase(),
    hash,
    parent: parentHash,
  };
}

export async function headerBlocks(
  ctx: SourceContext,
  after: number,
  most: number,
): Promise<Block[]> {
  let failure: unknown = new Error("no node to ask");
  for (const node of headerNodes) {
    try {
      const [latest] = await batch(ctx, node.url, [{ method: "eth_blockNumber", params: [] }]);
      const head = num(latest);
      if (head === undefined) throw new Error(`${node.url} gave no head`);
      const from = Math.max(after + 1, head - most + 1);
      const heights = Array.from({ length: Math.max(0, head - from + 1) }, (_, i) => from + i);
      const chunks: number[][] = [];
      for (let i = 0; i < heights.length; i += node.batch)
        chunks.push(heights.slice(i, i + node.batch));
      const read: Linked[][] = [];
      let next = 0;
      await Promise.all(
        Array.from({ length: Math.min(WORKERS, chunks.length) }, async () => {
          for (let i = next++; i < chunks.length; i = next++) {
            const own = chunks[i] as number[];
            const answers = await batch(
              ctx,
              node.url,
              own.map((h) => ({
                method: "eth_getBlockByNumber",
                params: [`0x${h.toString(16)}`, false],
              })),
            );
            read[i] = answers.map((a, n) => readHeader(a, own[n] as number));
          }
        }),
      );
      const blocks = read.flat();
      blocks.forEach((b, i) => {
        const parent = blocks[i - 1];
        if (parent && b.parent !== parent.hash)
          throw new Error(`${node.url} block ${b.height} does not follow the one before it`);
      });
      return blocks.map(({ height, timestamp, miner }) => ({ height, timestamp, miner }));
    } catch (error) {
      failure = error;
    }
  }
  throw failure;
}
