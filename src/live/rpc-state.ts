// Kept apart from rpcs.ts so the island that draws the table ships without the committed snapshot.

import { RPC_AGREEMENT } from "./clients";
import type { RpcCheck, RpcNetworkId, RpcNetworkStatus, RpcStatus } from "./types";

export const chainlistPage = (chainId: number) => `https://chainlist.org/chain/${chainId}`;

export const RPC_LAG_BLOCKS = 10;

export type RpcState =
  | "ok"
  | "behind"
  | "ahead"
  | "wrong-chain"
  | "unconfirmed"
  | "limited"
  | "down"
  | "unchecked";

export function endpointKey(url: string): string {
  try {
    const u = new URL(url);
    return `${u.protocol}//${u.host}${u.pathname.replace(/\/+$/, "")}${u.search}`.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

export function bestHeight(
  checks: readonly RpcCheck[],
  chainId: number,
  reference?: number,
): number | undefined {
  const heights = checks
    .filter((c) => c.up && c.chainId === chainId && c.height !== undefined)
    .map((c) => c.height as number);
  const votes = reference === undefined ? heights : [...heights, reference];
  if (votes.length === 1) return votes[0];
  return [...heights]
    .sort((a, b) => b - a)
    .find((h) => votes.filter((v) => Math.abs(v - h) <= RPC_AGREEMENT).length >= 2);
}

export function rpcState(check: RpcCheck, network: RpcNetworkStatus): RpcState {
  if (!check.checkedAt) return "unchecked";
  if (!check.up) return check.error === "rate limited" ? "limited" : "down";
  if (check.chainId !== undefined && check.chainId !== network.chainId) return "wrong-chain";
  if (check.chainId === undefined || check.height === undefined || network.best === undefined)
    return "unconfirmed";
  const lag = network.best - check.height;
  if (lag > RPC_LAG_BLOCKS) return "behind";
  if (-lag > RPC_AGREEMENT) return "ahead";
  return "ok";
}

export function rpcSummary(rpcs: RpcStatus | undefined): string {
  if (!rpcs) return "rpcs: none";
  const parts = (Object.keys(rpcs.networks) as RpcNetworkId[]).map((id) => {
    const network = rpcs.networks[id];
    const states = network.endpoints.map((e) => [rpcState(e, network), e.url] as const);
    const ok = states.filter(([s]) => s === "ok").length;
    const bad = states
      .filter(([s]) => s !== "ok" && s !== "unchecked")
      .map(([s, url]) => `${s}: ${url.replace(/^\w+:\/\//, "")}`);
    return `${id} ${ok}/${states.length} ok${bad.length ? ` (${bad.join(", ")})` : ""}`;
  });
  return `rpcs ${parts.join(", ")}, list read ${rpcs.list.fetchedAt}`;
}
