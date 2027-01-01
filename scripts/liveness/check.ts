// Whether a person opening a listed link would see the service working. A
// status code is not enough. etcerscan.com answered 200 with a frameset that
// loads etc.blockscout.com, which sends X-Frame-Options SAMEORIGIN, so a
// browser shows a blank page. Each check here reads the page the way a
// browser would see it (DNS, connection, TLS, status, redirects to another
// site, parked and for-sale pages, hosting defaults, frames whose target
// refuses framing, JavaScript-only shells) and, where the link is an RPC,
// explorer or pool, asks its API as well. The network sits behind `Net`, so
// tests run every rule with a fake fetch.

import { siteOf } from "./fetch";

export type Verdict = "alive" | "dead" | "moved" | "dropped" | "browser" | "unsure";

export interface Fetch {
  url: string;
  method: string;
  at: string;
  status?: number;
  error?: string;
}

export interface UrlCheck {
  url: string;
  verdict: Verdict;
  /** One line a person can read, the evidence for the verdict. */
  reason: string;
  status?: number;
  finalUrl?: string;
  title?: string;
  /** The start of the page's visible text, kept when the Net asks for it. */
  text?: string;
  /** The chain id an RPC or explorer API reported. */
  chainId?: string;
  /**
   * Dead for good, whatever the network. The site announces its end (a
   * shutdown notice) or the product never worked (a frame a browser shows
   * blank). The policy retires these at once.
   */
  closed?: boolean;
  fetched: Fetch[];
}

export interface Net {
  /** A fetch that starts its own timeout once the request leaves the host queue. */
  fetch: (url: string, init: RequestInit) => Promise<Response>;
  /** `ok`, `nxdomain`, `no-address` or a resolver error code. */
  resolve: (host: string) => Promise<string>;
  now: () => Date;
  sleep: (ms: number) => Promise<void>;
  userAgent: string;
  timeoutMs: number;
  /** Characters of visible text a page check keeps as `text`, none when unset. */
  keepText?: number;
}

const maxBytes = 1024 * 1024;
const maxHops = 8;

interface Got {
  status: number;
  headers: Headers;
  body: string;
  finalUrl: string;
}

/** Rejects with a timeout when `job` takes longer than `ms`. */
function deadline<T>(job: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(Object.assign(new Error("timeout"), { name: "TimeoutError" })),
      ms,
    );
  });
  return Promise.race([job, late]).finally(() => clearTimeout(timer));
}

async function readCapped(res: Response): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (size < maxBytes) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  await reader.cancel().catch(() => undefined);
  return Buffer.concat(chunks).subarray(0, maxBytes).toString("utf8");
}

/** The short code a failed request carries, `ENOTFOUND`, `CERT_HAS_EXPIRED`, `timeout`. */
export function errorCode(error: unknown): string {
  const e = error as Error & { cause?: { code?: string; message?: string } };
  if (e.name === "TimeoutError" || e.name === "AbortError") return "timeout";
  return e.cause?.code ?? (e as { code?: string }).code ?? e.cause?.message ?? e.message;
}

const tlsBroken =
  /^(CERT_HAS_EXPIRED|ERR_TLS_CERT_ALTNAME_INVALID|DEPTH_ZERO_SELF_SIGNED_CERT|SELF_SIGNED_CERT_IN_CHAIN|CERT_NOT_YET_VALID|ERR_SSL_|EPROTO|ERR_TLS_)/;
/** Chains Node rejects but browsers repair by fetching the missing intermediate. */
const tlsChain = /^(UNABLE_TO_VERIFY_LEAF_SIGNATURE|UNABLE_TO_GET_ISSUER_CERT)/;
const connDead = /^(ECONNREFUSED|ECONNRESET|EHOSTUNREACH|ENETUNREACH|UND_ERR_SOCKET|EPIPE)$/;

/** The verdict a failed request gives, after its retry. */
export function errorVerdict(code: string): { verdict: Verdict; reason: string } {
  if (/^(ENOTFOUND|EAI_NONAME)$/.test(code))
    return { verdict: "dead", reason: `does not resolve (${code})` };
  if (tlsBroken.test(code)) return { verdict: "dead", reason: `fails TLS with ${code}` };
  if (tlsChain.test(code))
    return { verdict: "unsure", reason: `fails TLS with ${code}, a chain browsers often repair` };
  if (connDead.test(code))
    return { verdict: "dead", reason: `refuses or drops the connection (${code})` };
  if (code === "UND_ERR_CONNECT_TIMEOUT")
    return { verdict: "dead", reason: "never completes a TCP connection" };
  if (code === "timeout") return { verdict: "unsure", reason: "times out" };
  return { verdict: "unsure", reason: `fails with ${code}` };
}

class Session {
  readonly fetched: Fetch[] = [];
  constructor(readonly net: Net) {}

  /** One request, no redirects followed, retried once on a network error or 5xx. */
  async once(url: string, init: RequestInit = {}): Promise<Got> {
    let last: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt) await this.net.sleep(3_000);
      const entry: Fetch = {
        url,
        method: init.method ?? "GET",
        at: this.net.now().toISOString(),
      };
      this.fetched.push(entry);
      try {
        const res = await this.net.fetch(url, {
          ...init,
          redirect: "manual",
          headers: {
            "user-agent": this.net.userAgent,
            accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
            "accept-language": "en-US,en;q=0.8",
            ...((init.headers as Record<string, string>) ?? {}),
          },
        });
        entry.status = res.status;
        const body = await deadline(readCapped(res), this.net.timeoutMs);
        if (res.status >= 500 && attempt === 0) continue;
        return { status: res.status, headers: res.headers, body, finalUrl: url };
      } catch (error) {
        last = error;
        entry.error = errorCode(error);
        if (/^(ENOTFOUND|EAI_NONAME)$/.test(entry.error) || tlsBroken.test(entry.error)) break;
      }
    }
    throw last ?? new Error("no response");
  }

  /** A GET that follows redirects by hand, so every hop is on record. */
  async get(url: string, init: RequestInit = {}): Promise<Got> {
    let current = url;
    for (let hop = 0; hop <= maxHops; hop++) {
      const got = await this.once(current, init);
      const location = got.headers.get("location");
      if (got.status >= 300 && got.status < 400 && location) {
        current = new URL(location, current).toString();
        continue;
      }
      return { ...got, finalUrl: current };
    }
    throw Object.assign(new Error("too many redirects"), { code: "TOO_MANY_REDIRECTS" });
  }
}

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
};

/** The visible text of an HTML page, scripts, styles and tags removed. */
export function visibleText(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|template|head)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function titleOf(html: string): string | undefined {
  return html
    .match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
    ?.replace(/\s+/g, " ")
    .trim();
}

/** Hosts a parked or for-sale domain redirects to. */
const marketplaceSites = new Set([
  "dan.com",
  "afternic.com",
  "sedo.com",
  "hugedomains.com",
  "godaddy.com",
  "atom.com",
  "squadhelp.com",
  "buydomains.com",
  "brandbucket.com",
  "undeveloped.com",
  "efty.com",
  "domainmarket.com",
  "parkingcrew.net",
  "bodis.com",
  "sav.com",
  "spaceship.com",
  "namecheap.com",
  "domainnamesales.com",
  "uniregistry.com",
  "epik.com",
  "porkbun.com",
  "perfectdomain.com",
  "domainagents.com",
  "dynadot.com",
  "afternic.net",
  "sedoparking.com",
  "above.com",
  "parklogic.com",
]);

/** Text of parked, for-sale and expired pages. */
const parkedMarkers = [
  /this domain (name )?(is|may be) for sale/i,
  /domain (name )?is for sale/i,
  /buy this domain/i,
  /the domain name [a-z0-9.-]+ is for sale/i,
  /this domain (has been|is) registered (at|with|by)/i,
  /this domain (name )?has expired/i,
  /parked (free|domain|by|on)/i,
  /domain parking/i,
  /this (web )?page is parked/i,
  /hugedomains\.com/i,
  /sedoparking|sedo\.com\/search|sedo domain parking/i,
  /dan\.com\/buy-domain|afternic\.com|parkingcrew|bodis\.com|above\.com\/marketplace/i,
  /godaddy\.com\/domainsearch|domain-for-sale|undeveloped\.com/i,
  /parkingpage\.namecheap\.com|namecheap parking/i,
  /window\.park\s*=|parklogic|\/park\.js|caf\.js\?/i,
  /is available for purchase|make an offer on this domain|inquire about this domain/i,
];

/** Titles and text of a server or host that has no site configured. */
const hostingDefaults = [
  /welcome to nginx/i,
  /apache2 (ubuntu|debian) default page/i,
  /test page for the (apache|nginx) http server/i,
  /\bit works!\s*$/i,
  /iis windows server|internet information services/i,
  /default web site page|default page for this domain|web server's default page/i,
  /cpanel|this account has been suspended|account suspended/i,
  /domain default page|plesk/i,
  /^index of \//i,
  /coming soon|under construction|launching soon/i,
  /site not found|there isn't a github pages site here/i,
  /deployment_not_found|the deployment could not be found|no such app|application not found/i,
  /this site can.t be reached|looks like this domain isn.t connected|domain is not connected/i,
  /this (web)?site is (currently )?(not available|unavailable|offline)/i,
  /future home of something quite cool|this domain is not configured/i,
  /there is no website configured at this address/i,
  /hostinger|website is ready\. the content is to be added/i,
];

/** The whole text of a page that is down for maintenance. */
const maintenanceMarker =
  /under maintenance|down for maintenance|scheduled maintenance|temporarily unavailable/i;

/** A title or heading announcing the service has ended. */
const shutdownTitle =
  /shut ?down notice|has (been )?shut ?down|is shutting down|ceased operations|service (has been )?discontinued|sunset notice|permanently (terminated|closed|shut)|service terminated|(reached|reaches) (its )?end[- ]of[- ](life|service)|is no longer (available|operating|in operation)/i;

/** The closure a page announces in its title or a top heading. */
export function closureNotice(html: string): string | undefined {
  const headings = [...html.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)].map((m) =>
    visibleText(m[1] ?? ""),
  );
  for (const probe of [titleOf(html) ?? "", ...headings]) {
    const hit = probe.match(shutdownTitle)?.[0];
    if (hit) return hit;
  }
  return undefined;
}

export function parkedMarker(html: string): string | undefined {
  for (const m of parkedMarkers) {
    const hit = html.match(m);
    if (hit) return hit[0];
  }
  return undefined;
}

/** A hosting default, judged from the title and, on short pages, the text. */
export function hostingDefault(html: string): string | undefined {
  const title = titleOf(html) ?? "";
  const text = visibleText(html);
  const probes = [title, text.length < 600 ? text : ""];
  for (const probe of probes) {
    if (!probe) continue;
    for (const m of hostingDefaults) {
      const hit = probe.match(m);
      if (hit) return hit[0];
    }
  }
  return undefined;
}

/** The frame a frameset page or a page made of one full-size iframe loads. */
export function soleFrame(html: string, base: string): string | undefined {
  const frameset = /<frameset\b/i.test(html);
  // Tag-manager iframes sit in <noscript> or at zero size, they show nothing.
  const shown = html.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ");
  const iframes = [
    ...shown.matchAll(/<(i?frame)\b[^>]*\bsrc\s*=\s*["']?([^"'\s>]+)[^>]*>/gi),
  ].filter(
    (m) =>
      !/googletagmanager|doubleclick|google-analytics/i.test(m[2] ?? "") &&
      !/\b(width|height)\s*=\s*["']?0["'\s>]|display\s*:\s*none|visibility\s*:\s*hidden/i.test(
        m[0],
      ),
  );
  const first = iframes[0];
  if (!first?.[2]) return undefined;
  const isFrame = first[1]?.toLowerCase() === "frame";
  if (!(frameset && isFrame)) {
    // An iframe counts only when the page has almost nothing else to show.
    const text = visibleText(html.replace(/<iframe\b[\s\S]*?<\/iframe>/gi, " "));
    if (iframes.length !== 1 || text.length > 200) return undefined;
  }
  try {
    return new URL(first[2], base).toString();
  } catch {
    return undefined;
  }
}

/** Whether a response may be shown in a frame on `parentOrigin`, and why not. */
export function framingBlock(headers: Headers, frameUrl: string, parentOrigin: string) {
  const frameOrigin = new URL(frameUrl).origin;
  const xfo = headers.get("x-frame-options")?.trim().toLowerCase();
  if (xfo === "deny") return "X-Frame-Options DENY";
  if (xfo === "sameorigin" && frameOrigin !== parentOrigin) return "X-Frame-Options SAMEORIGIN";
  const csp = headers.get("content-security-policy") ?? "";
  const ancestors = csp
    .split(";")
    .map((d) => d.trim())
    .find((d) => /^frame-ancestors\b/i.test(d));
  if (ancestors) {
    const sources = ancestors.split(/\s+/).slice(1);
    const parentHost = new URL(parentOrigin).hostname;
    const allowed = sources.some((s) => {
      if (s === "*") return true;
      if (s === "'self'") return frameOrigin === parentOrigin;
      if (s === "'none'") return false;
      const host = s.replace(/^[a-z]+:\/\//i, "").replace(/[:/].*$/, "");
      if (host.startsWith("*.")) return parentHost.endsWith(host.slice(1));
      return host === parentHost;
    });
    if (!allowed) return `CSP ${ancestors}`;
  }
  return undefined;
}

/** A page that renders nothing without JavaScript. */
export function jsShell(html: string): boolean {
  const text = visibleText(html);
  const scripts = /<script\b/i.test(html);
  const root = /<div[^>]+id=["'](root|app|__next|__nuxt|svelte|main)["'][^>]*>\s*<\/div>/i.test(
    html,
  );
  const noscript = /enable javascript|requires javascript|javascript (is )?required/i.test(html);
  return (
    scripts && (text.length < 150 || (root && text.length < 400) || (noscript && text.length < 400))
  );
}

function challenge(got: Got): boolean {
  if (got.headers.get("cf-mitigated") === "challenge") return true;
  const title = titleOf(got.body) ?? "";
  return (
    /just a moment|attention required|ddos-guard|checking your browser|access denied/i.test(
      title,
    ) || /challenge-platform|cf-chl-|_Incapsula_Resource|sgcaptcha/i.test(got.body)
  );
}

/** Two hosts under the same name, metamask.io and metamask.com. */
export const sameName = (a: string, b: string) =>
  siteOf(a).split(".")[0] === siteOf(b).split(".")[0];

function done(
  s: Session,
  url: string,
  verdict: Verdict,
  reason: string,
  extra: Partial<UrlCheck> = {},
): UrlCheck {
  return { url, verdict, reason, ...extra, fetched: s.fetched };
}

async function dnsDead(s: Session, url: string): Promise<UrlCheck | undefined> {
  const host = hostOf(url);
  if (!host) return done(s, url, "unsure", "is not a URL");
  const state = await deadline(s.net.resolve(host), 20_000).catch(() => "timeout");
  s.fetched.push({
    url: `dns:${host}`,
    method: "DNS",
    at: s.net.now().toISOString(),
    error: state === "ok" ? undefined : state,
  });
  if (state === "nxdomain") return done(s, url, "dead", "does not resolve (NXDOMAIN)");
  if (state === "no-address") return done(s, url, "dead", "has no DNS address");
  return undefined;
}

/** A web page, as a person opening it in a browser would see it. */
export async function checkPage(url: string, net: Net, depth = 0): Promise<UrlCheck> {
  const s = new Session(net);
  const dead = await dnsDead(s, url);
  if (dead) return dead;
  let got: Got;
  try {
    got = await s.get(url);
  } catch (error) {
    const code = errorCode(error);
    const v = errorVerdict(code);
    return done(s, url, v.verdict, v.reason);
  }
  const from = hostOf(url);
  const to = hostOf(got.finalUrl);
  const offsite = to && siteOf(to) !== siteOf(from) ? got.finalUrl : undefined;
  const extra: Partial<UrlCheck> = {
    status: got.status,
    ...(got.finalUrl !== url ? { finalUrl: got.finalUrl } : {}),
    ...(titleOf(got.body) ? { title: titleOf(got.body)?.slice(0, 120) } : {}),
    ...(net.keepText && visibleText(got.body)
      ? { text: visibleText(got.body).slice(0, net.keepText) }
      : {}),
  };
  const toMarket =
    offsite && (marketplaceSites.has(siteOf(to)) || /^(www\.)?(sedo|dan|afternic)\./.test(to));
  if (toMarket)
    return done(s, url, "dead", `redirects to the domain marketplace ${siteOf(to)}`, extra);
  if (got.status >= 400) {
    if (challenge(got))
      return done(s, url, "browser", `answers HTTP ${got.status} with a bot challenge`, extra);
    if ([401, 403, 429].includes(got.status))
      return done(s, url, "unsure", `answers HTTP ${got.status} to our request`, extra);
    return done(
      s,
      url,
      "dead",
      `answers HTTP ${got.status}${offsite ? ` after a redirect to ${got.finalUrl}` : ""}`,
      extra,
    );
  }
  if (challenge(got) && visibleText(got.body).length < 400)
    return done(s, url, "browser", "shows a bot challenge page", extra);
  const parked = parkedMarker(got.body);
  if (parked) return done(s, url, "dead", `shows a parked or for-sale page ("${parked}")`, extra);
  const isHtml =
    /html/i.test(got.headers.get("content-type") ?? "text/html") ||
    /<html|<body|<head/i.test(got.body);
  if (!got.body.trim()) return done(s, url, "dead", "answers with an empty body", extra);
  // A page that is only a maintenance notice, in any content type. Down, not closed.
  const short = visibleText(got.body);
  const maintenance = short.length < 200 ? short.match(maintenanceMarker)?.[0] : undefined;
  if (maintenance)
    return done(s, url, "dead", `shows only a maintenance notice ("${maintenance}")`, extra);
  if (isHtml) {
    const shutdown = closureNotice(got.body);
    if (shutdown)
      return done(s, url, "dead", `shows a shutdown notice ("${shutdown}")`, {
        ...extra,
        closed: true,
      });
    const fallback = hostingDefault(got.body);
    if (fallback)
      return done(
        s,
        url,
        "dead",
        `shows a hosting default or placeholder page ("${fallback}")`,
        extra,
      );
    const frame = depth === 0 ? soleFrame(got.body, got.finalUrl) : undefined;
    if (frame) {
      const parentOrigin = new URL(got.finalUrl).origin;
      const inner = await checkFrame(s, frame, parentOrigin);
      if (inner)
        return done(s, url, inner.verdict, inner.reason, {
          ...extra,
          ...(inner.closed ? { closed: true } : {}),
        });
      return done(s, url, "alive", `frames ${frame}, which allows it`, extra);
    }
    if (jsShell(got.body)) {
      const bundle = got.body.match(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
      let note = "";
      if (bundle) {
        try {
          const b = await s.once(new URL(bundle, got.finalUrl).toString());
          note = b.status < 400 ? ", its script loads" : `, its script answers HTTP ${b.status}`;
        } catch (error) {
          note = `, its script fails (${errorCode(error)})`;
        }
      }
      return done(s, url, "browser", `renders only with JavaScript${note}`, extra);
    }
    if (visibleText(got.body).length < 20 && !/<img|<video|<canvas/i.test(got.body))
      return done(s, url, "dead", "shows no visible content", extra);
  }
  if (offsite && !sameName(from, to))
    return done(s, url, "moved", `redirects to ${got.finalUrl}`, extra);
  return done(
    s,
    url,
    "alive",
    offsite ? `redirects to ${got.finalUrl} under the same name` : `answers HTTP ${got.status}`,
    extra,
  );
}

/** The frame inside a frameset, judged from the parent's origin. */
async function checkFrame(s: Session, frame: string, parentOrigin: string) {
  try {
    const got = await s.get(frame);
    if (got.status >= 400)
      return {
        verdict: "dead" as const,
        reason: `only frames ${frame}, which answers HTTP ${got.status}`,
      };
    const blocked = framingBlock(got.headers, got.finalUrl, parentOrigin);
    if (blocked)
      return {
        verdict: "dead" as const,
        reason: `only frames ${frame}, which sends ${blocked}, so a browser shows a blank page`,
        closed: true,
      };
    const parked = parkedMarker(got.body);
    if (parked) return { verdict: "dead" as const, reason: `only frames ${frame}, a parked page` };
    const fallback = hostingDefault(got.body);
    if (fallback)
      return {
        verdict: "dead" as const,
        reason: `only frames ${frame}, a placeholder page ("${fallback}")`,
      };
    return undefined;
  } catch (error) {
    const v = errorVerdict(errorCode(error));
    return v.verdict === "dead"
      ? { verdict: "dead" as const, reason: `only frames ${frame}, which ${v.reason}` }
      : undefined;
  }
}

/** The chain id a network id expects, mainnet when unset. */
export function expectedChainId(network: string | undefined): string | undefined {
  if (!network || network === "mainnet" || network === "etc") return "0x3d";
  if (network === "mordor") return "0x3f";
  return undefined;
}

const rpcBody = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_chainId", params: [] });

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** An RPC endpoint, by `eth_chainId`. */
export async function checkRpc(url: string, net: Net, expected = "0x3d"): Promise<UrlCheck> {
  const s = new Session(net);
  if (!/^https?:/i.test(url)) return done(s, url, "unsure", "is not an HTTP endpoint, not checked");
  const dead = await dnsDead(s, url);
  if (dead) return dead;
  try {
    const got = await s.once(url, {
      method: "POST",
      body: rpcBody,
      headers: { "content-type": "application/json", accept: "application/json" },
    });
    const json = parseJson(got.body) as
      | { result?: string; error?: { message?: string } }
      | undefined;
    if (json?.result) {
      const id = String(json.result).toLowerCase();
      if (BigInt(id) === BigInt(expected))
        return done(s, url, "alive", `answers eth_chainId ${id}`, {
          status: got.status,
          chainId: id,
        });
      return done(s, url, "dropped", `answers eth_chainId ${id}, not ${expected}`, {
        status: got.status,
        chainId: id,
      });
    }
    if ([401, 403, 429].includes(got.status) || json?.error)
      return done(
        s,
        url,
        "unsure",
        `answers HTTP ${got.status}${json?.error?.message ? `, ${json.error.message}` : ""}`,
        { status: got.status },
      );
    if (got.status >= 300 && got.status < 400)
      return done(s, url, "unsure", `answers HTTP ${got.status}, a redirect`, {
        status: got.status,
      });
    if (got.status >= 400)
      return done(s, url, "dead", `answers HTTP ${got.status} to eth_chainId`, {
        status: got.status,
      });
    return done(s, url, "dead", "gives no JSON-RPC answer to eth_chainId", { status: got.status });
  } catch (error) {
    const v = errorVerdict(errorCode(error));
    return done(s, url, v.verdict, v.reason);
  }
}

/**
 * An explorer's API next to its front end: Blockscout's `/api/eth-rpc`
 * (`eth_chainId`), `/api/v2/stats`, then the Etherscan-style
 * `/api?module=block&action=eth_block_number`. Any JSON answer shows the
 * explorer runs. Undefined when none answers.
 */
export async function checkExplorerApi(
  url: string,
  net: Net,
  expected = "0x3d",
): Promise<UrlCheck | undefined> {
  const s = new Session(net);
  const base = url.replace(/[?#].*$/, "").replace(/\/+$/, "");
  try {
    const rpc = await s.once(`${base}/api/eth-rpc`, {
      method: "POST",
      body: rpcBody,
      headers: { "content-type": "application/json", accept: "application/json" },
    });
    const json = parseJson(rpc.body) as { result?: string } | undefined;
    if (typeof json?.result === "string" && /^0x[0-9a-f]+$/i.test(json.result)) {
      const id = json.result.toLowerCase();
      return BigInt(id) === BigInt(expected)
        ? done(s, url, "alive", `has an explorer API answering eth_chainId ${id}`, { chainId: id })
        : done(
            s,
            url,
            "dropped",
            `has an explorer API answering eth_chainId ${id}, not ${expected}`,
            { chainId: id },
          );
    }
  } catch {
    // Not a Blockscout, try the next.
  }
  for (const path of ["/api/v2/stats", "/api?module=block&action=eth_block_number"]) {
    try {
      const got = await s.once(`${base}${path}`, { headers: { accept: "application/json" } });
      const json = parseJson(got.body) as Record<string, unknown> | undefined;
      if (
        got.status < 400 &&
        json &&
        typeof json === "object" &&
        ("total_blocks" in json || "result" in json)
      )
        return done(s, url, "alive", `has an explorer API answering JSON at ${path}`, {
          status: got.status,
        });
    } catch {
      // Try the next.
    }
  }
  return undefined;
}

/** An open-ethereum-pool style `/api/stats`, undefined when it does not answer JSON. */
export async function checkPoolApi(url: string, net: Net): Promise<UrlCheck | undefined> {
  const s = new Session(net);
  let origin: string;
  try {
    origin = new URL(url).origin;
  } catch {
    return undefined;
  }
  try {
    const got = await s.once(`${origin}/api/stats`, { headers: { accept: "application/json" } });
    const json = parseJson(got.body);
    if (got.status < 400 && json && typeof json === "object")
      return done(s, url, "alive", "has a pool API answering JSON at /api/stats", {
        status: got.status,
      });
  } catch {
    // No API.
  }
  return undefined;
}
