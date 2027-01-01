import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { stableHash } from "../../src/graph/hash";
import { repoUrl } from "../../src/links/repo";

export type Fetch = typeof fetch;

export interface HttpOptions {
  fetch?: Fetch;
  cacheDir?: string;
  timeoutMs?: number;
  retries?: number;
  sleep?: (ms: number) => Promise<void>;
  userAgent?: string;
  githubToken?: string;
}

export interface Got {
  status: number;
  body: string;
  cached: boolean;
}

interface CacheRecord {
  url: string;
  etag?: string;
  lastModified?: string;
  body: string;
}

export class HttpError extends Error {
  constructor(
    readonly url: string,
    readonly status: number,
  ) {
    super(`${url} answered ${status}`);
  }
}

const defaultAgent = `etc-web-neoclassic-batch (+${repoUrl})`;

export class Http {
  readonly #fetch: Fetch;
  readonly #options: HttpOptions;
  #requests = 0;

  constructor(options: HttpOptions = {}) {
    this.#options = options;
    this.#fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  requests(): number {
    return this.#requests;
  }

  #cacheFile(url: string): string | undefined {
    return this.#options.cacheDir
      ? join(this.#options.cacheDir, `${stableHash(url)}.json`)
      : undefined;
  }

  async #readCache(url: string): Promise<CacheRecord | undefined> {
    const file = this.#cacheFile(url);
    if (!file) return undefined;
    try {
      const record = JSON.parse(await readFile(file, "utf8")) as CacheRecord;
      return record.url === url ? record : undefined;
    } catch {
      return undefined;
    }
  }

  async #writeCache(record: CacheRecord): Promise<void> {
    const file = this.#cacheFile(record.url);
    if (!file) return;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(record));
  }

  async get(
    url: string,
    init: { headers?: Record<string, string>; conditional?: boolean } = {},
  ): Promise<Got> {
    const headers: Record<string, string> = {
      "user-agent": this.#options.userAgent ?? defaultAgent,
      ...init.headers,
    };
    if (this.#options.githubToken && new URL(url).hostname === "api.github.com") {
      headers.authorization = `Bearer ${this.#options.githubToken}`;
    }
    const cached = init.conditional ? await this.#readCache(url) : undefined;
    if (cached?.etag) headers["if-none-match"] = cached.etag;
    else if (cached?.lastModified) headers["if-modified-since"] = cached.lastModified;
    const response = await this.#send(url, headers);
    if (response.status === 304 && cached) {
      return { status: 304, body: cached.body, cached: true };
    }
    if (!response.ok) throw new HttpError(url, response.status);
    const body = await response.text();
    if (init.conditional) {
      const etag = response.headers.get("etag") ?? undefined;
      const lastModified = response.headers.get("last-modified") ?? undefined;
      if (etag || lastModified) await this.#writeCache({ url, etag, lastModified, body });
    }
    return { status: response.status, body, cached: false };
  }

  /**
   * GET url as bytes. A redirect to another host drops the GitHub token. Throws HttpError on any
   * non-2xx.
   */
  async bytes(url: string, init: { headers?: Record<string, string> } = {}): Promise<Uint8Array> {
    const headers: Record<string, string> = {
      "user-agent": this.#options.userAgent ?? defaultAgent,
      ...init.headers,
    };
    if (this.#options.githubToken && new URL(url).hostname === "api.github.com") {
      headers.authorization = `Bearer ${this.#options.githubToken}`;
    }
    const response = await this.#send(url, headers);
    if (!response.ok) throw new HttpError(url, response.status);
    return new Uint8Array(await response.arrayBuffer());
  }

  async json<T>(url: string, init: Parameters<Http["get"]>[1] = {}): Promise<T> {
    const got = await this.get(url, {
      ...init,
      headers: { accept: "application/json", ...init.headers },
    });
    return JSON.parse(got.body) as T;
  }

  /** POSTs a question whose answer changes nothing, since a failed one is sent again. */
  async ask<T>(url: string, question: unknown): Promise<T> {
    const response = await this.#send(
      url,
      {
        "user-agent": this.#options.userAgent ?? defaultAgent,
        accept: "application/json",
        "content-type": "application/json",
      },
      JSON.stringify(question),
    );
    if (!response.ok) throw new HttpError(url, response.status);
    return (await response.json()) as T;
  }

  async #send(url: string, headers: Record<string, string>, body?: string): Promise<Response> {
    const retries = this.#options.retries ?? 3;
    const sleep = this.#options.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
    for (let attempt = 0; ; attempt++) {
      this.#requests++;
      let response: Response | undefined;
      let failure: unknown;
      try {
        response = await this.#fetch(url, {
          headers,
          ...(body === undefined ? {} : { method: "POST", body }),
          redirect: "follow",
          signal: AbortSignal.timeout(this.#options.timeoutMs ?? 20_000),
        });
      } catch (error) {
        failure = error;
      }
      const retryable =
        failure !== undefined ||
        (response !== undefined && (response.status === 429 || response.status >= 500));
      if (!retryable || attempt >= retries) {
        if (response) return response;
        throw failure;
      }
      const after = Number(response?.headers.get("retry-after"));
      const wait = Number.isFinite(after) && after > 0 ? after * 1000 : 1000 * 2 ** attempt;
      await sleep(Math.min(wait, 60_000));
    }
  }
}
