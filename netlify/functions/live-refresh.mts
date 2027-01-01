import { getStore } from "@netlify/blobs";
import { parseHistory } from "../../src/live/change";
import { HISTORY_STORE, recordRun } from "../../src/live/history";
import { rpcSummary } from "../../src/live/rpc-state";
import { HISTORY_KEY, refresh, STORE_NAME } from "../../src/live/serve";

export default async () => {
  const store = getStore(STORE_NAME);
  const doc = await refresh(store);
  const recorded = await recordRun(getStore(HISTORY_STORE), doc, new Date()).then(
    (n) => `history: ${n} series today`,
    (error: unknown) =>
      `history: failed, ${error instanceof Error ? error.message : String(error)}`,
  );
  const stale = Object.entries(doc.figures).filter(([, f]) => f.stale);
  const samples = parseHistory(
    await store.get(HISTORY_KEY, { type: "json" }).catch(() => undefined),
  ).samples;
  const withClients = samples.filter((s) => s.nodes).length;
  const pools = doc.pools
    ? `pools: ${doc.pools.window.blocks} blocks${doc.pools.stale ? " (stale)" : ""}`
    : "pools: none";
  console.log(
    `live-refresh: ${Object.keys(doc.figures).length} figures, ${stale.length} stale, failed: ${doc.failed.join(", ") || "none"}, history: ${samples.length} samples (${withClients} with clients) since ${samples[0]?.at ?? "none"}, disagreed: ${doc.disagreed?.join("; ") || "none"}, ${rpcSummary(doc.rpcs)}, ${pools}, ${recorded}`,
  );
};

export const config = {
  schedule: "7 * * * *",
};
