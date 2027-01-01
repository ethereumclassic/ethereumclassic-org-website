// Polite fetching for the icon resolver and the liveness probe. Every
// request has a timeout and a body cap. Network errors, 429 and 5xx are
// retried twice with a doubling pause, and a host that does not exist is
// never retried. `mapPool` runs a job over a list four at a time.

import { promises as dns } from "node:dns";

export const browserHeaders = {
  "user-agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
  accept: "text/html,application/xhtml+xml,image/avif,image/webp,image/svg+xml,image/*,*/*;q=0.8",
  "accept-language": "en-US,en;q=0.8",
};

export interface Fetched {
  url: string;
  /** The URL after redirects. */
  finalUrl: string;
  status: number;
  contentType: string;
  body: Buffer;
}

export interface FetchOptions {
  timeoutMs?: number;
  retries?: number;
  backoffMs?: number;
  /** Bytes kept from the body, the rest is dropped. */
  maxBytes?: number;
  headers?: Record<string, string>;
}

/** The short reason a request failed, `ENOTFOUND`, `timed out`, `CERT_HAS_EXPIRED`. */
export function failureOf(error: unknown): string {
  const e = error as Error & { cause?: { code?: string; message?: string } };
  if (e.name === "TimeoutError" || e.name === "AbortError") return "timed out";
  return e.cause?.code ?? e.cause?.message ?? e.message ?? String(error);
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

async function readCapped(res: Response, maxBytes: number): Promise<Buffer> {
  if (!res.body) return Buffer.alloc(0);
  const chunks: Buffer[] = [];
  let size = 0;
  const reader = res.body.getReader();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(Buffer.from(value));
    size += value.length;
    if (size >= maxBytes) {
      await reader.cancel().catch(() => undefined);
      break;
    }
  }
  return Buffer.concat(chunks).subarray(0, maxBytes);
}

/**
 * One GET with retries. Resolves with any HTTP status once retries are
 * spent, throws only when no response came back at all.
 */
export async function politeGet(url: string, options: FetchOptions = {}): Promise<Fetched> {
  const retries = options.retries ?? 2;
  const backoff = options.backoffMs ?? 2_000;
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt) await sleep(backoff * 2 ** (attempt - 1));
    try {
      const res = await fetch(url, {
        headers: { ...browserHeaders, ...(options.headers ?? {}) },
        redirect: "follow",
        signal: AbortSignal.timeout(options.timeoutMs ?? 15_000),
      });
      const retryable = res.status === 429 || res.status >= 500;
      if (retryable && attempt < retries) {
        await res.body?.cancel().catch(() => undefined);
        continue;
      }
      return {
        url,
        finalUrl: res.url || url,
        status: res.status,
        contentType: (res.headers.get("content-type") ?? "").toLowerCase(),
        body: await readCapped(res, options.maxBytes ?? 4 * 1024 * 1024),
      };
    } catch (error) {
      lastError = error;
      const reason = failureOf(error);
      // A name that does not resolve or a broken certificate will not heal in seconds.
      if (/ENOTFOUND|CERT_|ERR_TLS|SELF_SIGNED|UNABLE_TO_VERIFY/.test(reason)) break;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

/** Runs `job` over `items` with `limit` in flight, results in input order. */
export async function mapPool<T, R>(
  items: readonly T[],
  limit: number,
  job: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await job(items[i] as T, i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

/** `nxdomain` when the name does not exist, `ok` when it has an address, else the error code. */
export async function dnsState(host: string): Promise<string> {
  const codes: string[] = [];
  for (const lookup of [dns.resolve4, dns.resolve6, dns.resolveCname]) {
    try {
      const found = await lookup.call(dns, host);
      if (found.length) return "ok";
    } catch (error) {
      codes.push((error as { code?: string }).code ?? "error");
    }
  }
  if (codes.includes("ENOTFOUND")) return "nxdomain";
  return codes.find((c) => c !== "ENODATA") ?? "no-address";
}

const twoPartSuffixes = new Set([
  "co.uk",
  "org.uk",
  "com.au",
  "co.jp",
  "com.br",
  "co.kr",
  "com.tr",
  "com.cn",
  "com.hk",
  "co.in",
  "co.id",
  "com.sg",
  "com.vn",
  "co.za",
  "com.mx",
  "com.ar",
]);

/** The registrable domain of a host, `bar.co.uk` for `www.foo.bar.co.uk`. */
export function siteOf(host: string): string {
  const parts = host.toLowerCase().replace(/\.$/, "").split(".");
  const two = parts.slice(-2).join(".");
  return parts.slice(twoPartSuffixes.has(two) ? -3 : -2).join(".");
}

/** Markers of a parked, for-sale or placeholder page, matched on the page text. */
const parkedMarkers = [
  /this domain (name )?(is|may be) for sale/i,
  /buy this domain/i,
  /domain is for sale/i,
  /the domain name [a-z0-9.-]+ is for sale/i,
  /this domain has been registered/i,
  /parked (free|domain|by)/i,
  /domain parking/i,
  /hugedomains\.com/i,
  /sedoparking|sedo\.com\/search/i,
  /dan\.com\/buy-domain|afternic\.com|parkingcrew|bodis\.com|above\.com\/marketplace/i,
  /godaddy\.com\/domainsearch|domain-for-sale|undeveloped\.com/i,
  /window\.park\s*=|parklogic/i,
  /This domain is not configured|Future home of something quite cool/i,
  /There is no website configured at this address/i,
];

export function looksParked(html: string): string | undefined {
  for (const marker of parkedMarkers) {
    const m = html.match(marker);
    if (m) return m[0];
  }
  return undefined;
}

/** The text of a page's <title>, entities left as written. */
export function titleOf(html: string): string | undefined {
  return html
    .match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
    ?.replace(/\s+/g, " ")
    .trim();
}

/** The value of a <meta property|name="…"> tag. */
export function metaOf(html: string, key: string): string | undefined {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const name = tag.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1];
    if (name?.toLowerCase() !== key.toLowerCase()) continue;
    return tag
      .match(/\bcontent\s*=\s*("([^"]*)"|'([^']*)')/i)
      ?.slice(2)
      .find(Boolean);
  }
  return undefined;
}
