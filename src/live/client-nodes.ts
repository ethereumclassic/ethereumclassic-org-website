import { getJson, record, type SourceContext } from "./readers/http";
import { type ClientNodes, clientNodeKeys } from "./types";

export const TRIFORCE_PEERS = "https://triforce.classix.dev/api/devp2p-peers";
const PAGE = 200;
const PAGES = 10;

/**
 * Core-Geth's own releases are all in the 1.12 line, so a node that names 1.13 or later runs a
 * build from somewhere else.
 */
export function nodeKey(client: unknown, version: unknown): (typeof clientNodeKeys)[number] {
  if (client === "core-geth" && !String(version).startsWith("1.12.")) return "other-core-geth";
  return clientNodeKeys.find((key) => key === client) ?? "other";
}

export async function readClientNodes(ctx: SourceContext): Promise<ClientNodes> {
  const seen = new Map<string, ReturnType<typeof nodeKey>>();
  for (let page = 0; page < PAGES; page++) {
    const url = `${TRIFORCE_PEERS}?limit=${PAGE}&offset=${page * PAGE}`;
    const { found, peers } = record(await getJson(ctx, url));
    if (found !== true || !Array.isArray(peers)) throw new Error("Triforce gave no peer list");
    for (const raw of peers) {
      const { pubkey, client, version, sync_state: state } = record(raw);
      if (typeof pubkey === "string" && state === "synced")
        seen.set(pubkey, nodeKey(client, version));
    }
    if (peers.length < PAGE) break;
  }
  if (seen.size === 0) throw new Error("Triforce saw no node in sync");
  const counts: ClientNodes["counts"] = {};
  for (const key of seen.values()) counts[key] = (counts[key] ?? 0) + 1;
  return { checkedAt: (ctx.now ?? new Date()).toISOString(), counts };
}
