// Client-safe: no fetch and no Node built-ins here, so the islands that import it stay light in
// the browser.

import { isRecord } from "./types";

export const RPC_AGREEMENT = 50;

export function clientOf(name: unknown): string {
  const first = typeof name === "string" ? (name.split("/")[0] ?? "").trim().toLowerCase() : "";
  if (first === "coregeth" || first === "core-geth") return "core-geth";
  return first || "unknown";
}

export const knownClients = ["core-geth", "besu", "getc", "nethermind", "fukuii", "retc"] as const;

const known = new Set<string>(knownClients);

export const isKnownClient = (client: string): boolean => known.has(client);

export const knownBreakdown = (breakdown: Record<string, number>): Record<string, number> =>
  Object.fromEntries(Object.entries(breakdown).filter(([client]) => known.has(client)));

export function versionOf(name: unknown): string {
  const parts = typeof name === "string" ? name.split("/").slice(1) : [];
  for (const part of parts) {
    const version = part.match(/^v\d+\.\d+\.\d+/)?.[0];
    if (version) return version;
  }
  return "other";
}

export function countryOf(peer: Record<string, unknown>): string | undefined {
  const info = peer.ip_info;
  const code = isRecord(info) ? info.countryCode : undefined;
  return typeof code === "string" && /^[A-Z]{2}$/.test(code) ? code : undefined;
}
