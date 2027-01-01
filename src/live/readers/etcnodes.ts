import { clientOf, countryOf, isKnownClient, knownBreakdown, versionOf } from "../clients";
import type { LiveSource } from "../types";
import { getJson, type Reading, record, type SourceReader } from "./http";

export const etcnodes: LiveSource = {
  id: "etcnodes",
  name: "etcnodes.org",
  url: "https://etcnodes.org/",
};

const tally = (values: Iterable<string | undefined>) => {
  const out: Record<string, number> = {};
  for (const value of values) if (value) out[value] = (out[value] ?? 0) + 1;
  return out;
};

export const etcnodesReader: SourceReader = {
  id: etcnodes.id,
  async read(ctx) {
    const peers = await getJson(ctx, "https://api.etcnodes.org/peers");
    if (!Array.isArray(peers)) throw new Error("etcnodes peers is not a list");
    const seen = new Map<string, { client: string; version: string; country?: string }>();
    for (const peer of peers.map(record)) {
      const id = typeof peer.id === "string" ? peer.id : JSON.stringify(peer.enode);
      seen.set(id, {
        client: clientOf(peer.name),
        version: versionOf(peer.name),
        country: countryOf(peer),
      });
    }
    const nodes = [...seen.values()];
    const breakdown = tally(nodes.map((n) => n.client));
    const countries = tally(nodes.map((n) => n.country));
    const versions = tally(
      nodes.filter((n) => isKnownClient(n.client)).map((n) => `${n.client}/${n.version}`),
    );
    const out: Reading[] = [
      { key: "nodes", value: seen.size, source: etcnodes, breakdown: knownBreakdown(breakdown) },
    ];
    if (Object.keys(countries).length > 0)
      out.push({
        key: "nodeCountries",
        value: Object.keys(countries).length,
        source: etcnodes,
        breakdown: countries,
      });
    if (Object.keys(versions).length > 0)
      out.push({
        key: "nodeVersions",
        value: Object.keys(versions).filter((v) => !v.endsWith("/other")).length,
        source: etcnodes,
        breakdown: versions,
      });
    return { readings: out, failed: [] };
  },
};
