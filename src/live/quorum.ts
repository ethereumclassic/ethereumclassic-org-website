import { endpointKey, rpcState } from "./rpc-state";
import type { LiveDoc } from "./types";

export const DRAW_SIZE = 3;
export const QUORUM = 2;
/** The head moves while the providers are asked, so heads this many blocks apart agree. */
export const HEAD_TOLERANCE = 2;
export const STATUS_MAX_AGE_MS = 90 * 60 * 1000;

export const rpcEndpoints = [
  "https://rpc.classix.dev",
  "https://etc.etcdesktop.com",
  "https://0xrpc.io/etc",
  "https://ethereum-classic.drpc.org",
  "https://rpc.etcmc.xyz",
];

/**
 * Endpoints kept out of the draw because their operators' terms or limits do not allow about 20
 * requests in a few seconds with the result shown on the site. They stay on the status table.
 */
export const drawExclusions: Record<string, string> = {
  "ethereum-classic-mainnet.gateway.tatum.io":
    "5 requests a minute without a key, and the terms of use bar public display",
  "besu-at.etc-network.info": "limited to 1 request every 2 seconds",
  "geth-at.etc-network.info": "limited to 1 request every 2 seconds",
  "rpc.swiftnodes.io": "the shared demo key is limited to 2 requests a second",
  "61.rpc.thirdweb.com": "the docs expect a client id in the URL",
  "lb.routeme.sh": "the free community endpoint answered 429 after a few calls on 2026-11-20",
};

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
};

export const siteOf = (url: string): string => hostOf(url).split(".").slice(-2).join(".");

export const providerId = (url: string): string => `rpc:${hostOf(url)}`;

export interface PoolOptions {
  previous?: Pick<LiveDoc, "generatedAt" | "failed" | "rpcs">;
  now: Date;
  listed?: readonly string[];
  exclusions?: Readonly<Record<string, string>>;
}

const unhealthy = new Set(["down", "limited", "behind", "ahead", "wrong-chain"]);

export function drawPool({
  previous,
  now,
  listed = rpcEndpoints,
  exclusions = drawExclusions,
}: PoolOptions): string[] {
  const recent = (iso: string | undefined) =>
    iso !== undefined && Math.abs(now.getTime() - Date.parse(iso)) <= STATUS_MAX_AGE_MS;
  const mainnet = previous?.rpcs?.networks.mainnet;
  const judged = mainnet && !previous?.rpcs?.stale && recent(previous?.rpcs?.checkedAt);
  const failedLast = new Set(previous && recent(previous.generatedAt) ? previous.failed : []);
  const out = new Set<string>();
  if (mainnet && judged)
    for (const check of mainnet.endpoints)
      if (unhealthy.has(rpcState(check, mainnet))) out.add(endpointKey(check.url));
  const pool = new Map<string, string>();
  for (const url of [...listed, ...(mainnet?.endpoints ?? []).map((e) => e.url)]) {
    const key = endpointKey(url);
    if (!/^https?:\/\//.test(url) || pool.has(key) || out.has(key)) continue;
    if (hostOf(url) in exclusions || failedLast.has(providerId(url))) continue;
    pool.set(key, url);
  }
  return [...pool.values()];
}

export function drawOrder(pool: readonly string[], random: () => number = Math.random): string[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j] as string, shuffled[i] as string];
  }
  const sites = new Set<string>();
  return shuffled.filter((url) => {
    if (sites.has(siteOf(url))) return false;
    sites.add(siteOf(url));
    return true;
  });
}

export const carries = (count: number, asked: number) => count >= QUORUM && count * 2 > asked;

export interface HeadAgreement<T> {
  height: number;
  agreed: T[];
  dissent: T[];
}

/**
 * The height is the group's second highest head, so two providers stand behind it and neither sets
 * it alone.
 */
export function agreeHeads<T extends { height: number }>(
  answers: readonly T[],
): HeadAgreement<T> | undefined {
  let best: T[] = [];
  for (const top of [...new Set(answers.map((a) => a.height))].sort((a, b) => b - a)) {
    const group = answers.filter((a) => a.height <= top && top - a.height <= HEAD_TOLERANCE);
    if (group.length > best.length) best = group;
  }
  if (!carries(best.length, answers.length)) return;
  const heights = best.map((a) => a.height).sort((a, b) => b - a);
  return {
    height: heights[1] as number,
    agreed: best,
    dissent: answers.filter((a) => !best.includes(a)),
  };
}

export interface Answer<P, T> {
  by: P;
  value: T;
}

export interface Agreed<P, T> {
  value: T;
  answers: Answer<P, T>[];
}

export interface QuorumOptions<P, T> {
  same: (a: T, b: T) => boolean;
  what: string;
  name: (provider: P) => string;
  notes: string[];
}

export function quorumRead<P, T>(
  providers: readonly P[],
  ask: (provider: P) => Promise<T>,
  { same, what, name, notes }: QuorumOptions<P, T>,
): Promise<Agreed<P, T> | undefined> {
  return new Promise((resolve) => {
    const answers: Answer<P, T>[] = [];
    let pending = providers.length;
    let agreed: Agreed<P, T> | undefined;
    let over = false;
    const differs = (by: P) => notes.push(`${name(by)} ${what} differs`);
    const settle = () => {
      if (over) return;
      let best: Answer<P, T>[] = [];
      for (const a of answers) {
        const group = answers.filter((b) => same(a.value, b.value));
        if (group.length > best.length) best = group;
      }
      if (carries(best.length, providers.length)) {
        over = true;
        agreed = { value: (best[0] as Answer<P, T>).value, answers: best };
        for (const a of answers) if (!best.includes(a)) differs(a.by);
        resolve(agreed);
      } else if (pending === 0) {
        over = true;
        notes.push(
          answers.length >= QUORUM
            ? `${what} no agreement among ${answers.map((a) => name(a.by)).join(", ")}`
            : `${what} ${answers.length} of ${providers.length} answered`,
        );
        resolve(undefined);
      }
    };
    if (pending === 0) settle();
    for (const by of providers)
      (async () => ask(by))().then(
        (value) => {
          pending--;
          if (!agreed) {
            answers.push({ by, value });
            settle();
          } else if (same(agreed.value, value)) agreed.answers.push({ by, value });
          else differs(by);
        },
        () => {
          pending--;
          settle();
        },
      );
  });
}

export function median(values: readonly number[]): number | undefined {
  if (values.length === 0) return;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 === 1
    ? sorted[mid]
    : ((sorted[mid - 1] as number) + (sorted[mid] as number)) / 2;
}
