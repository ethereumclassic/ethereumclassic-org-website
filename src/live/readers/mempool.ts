// A refused node is asked once more, since the RPC status check hits the same hosts at the same
// time and their limits are tight.

import { endedDays } from "../block-waits";
import { addDepth, emptyMempool, meanDepth } from "../mempool";
import { median, QUORUM } from "../quorum";
import type { LiveSource } from "../types";
import { getJson, num, record, type SourceContext, type SourceReader } from "./http";
import { RPC_HEAD_TIMEOUT_MS, rpcSource } from "./rpc";

/**
 * Only these public endpoints allow the method and showing its result. One question every ten
 * minutes is inside the limits of all three.
 */
export const poolNodes = [
  "https://etc.etcdesktop.com",
  "https://geth-at.etc-network.info",
  "https://rpc.swiftnodes.io/rpc/etc",
];

const RETRY_MS = 2000;

async function poolSize(ctx: SourceContext, url: string): Promise<number> {
  const body = record(
    await getJson(ctx, url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "txpool_status", params: [] }),
    }),
  );
  const depth = num(record(body.result).pending);
  if (depth === undefined || depth < 0) throw new Error(`${url} gave no pool size`);
  return depth;
}

const pending = (nodes: readonly LiveSource[]): LiveSource => ({
  id: "mempool",
  name: nodes.map((n) => n.name).join(", "),
  url: "https://etc.blockscout.com/txs?tab=pending",
});

export const mempoolReader: SourceReader = {
  id: "mempool",
  async read(ctx) {
    const now = ctx.now ?? new Date();
    const short = { ...ctx, timeoutMs: Math.min(ctx.timeoutMs, RPC_HEAD_TIMEOUT_MS) };
    const asked = await Promise.allSettled(
      poolNodes.map(async (url) => {
        const depth = await poolSize(short, url).catch(async (error) => {
          if (error instanceof Error && error.name === "TimeoutError") throw error;
          await new Promise((done) => setTimeout(done, ctx.poolRetryMs ?? RETRY_MS));
          return poolSize(short, url);
        });
        return { depth, source: rpcSource(url) };
      }),
    );
    const answers = asked.flatMap((a) => (a.status === "fulfilled" ? [a.value] : []));
    const failed = asked.flatMap((a, i) =>
      a.status === "rejected" ? [`mempool:${new URL(poolNodes[i] as string).host}`] : [],
    );
    if (answers.length < QUORUM) return { readings: [], failed };
    const depth = median(answers.map((a) => a.depth)) ?? 0;
    const mempool = addDepth(ctx.mempool ?? emptyMempool(), depth, now);
    const read = meanDepth(mempool, now);
    if (!read) return { readings: [], failed, mempool };
    const sources = answers.map((a) => a.source);
    const over =
      read.samples === 1
        ? "one sample so far"
        : `the mean of ${read.samples} samples over ${read.hours === 1 ? "the last hour" : `the last ${read.hours} hours`}`;
    return {
      readings: [
        {
          key: "pendingTransactions",
          value: read.value,
          source: pending(sources),
          sources,
          note: `Transactions waiting in the pools of these nodes, the middle of their answers, ${over}`,
          days: endedDays(mempool.days, now),
        },
      ],
      failed,
      mempool,
    };
  },
};
