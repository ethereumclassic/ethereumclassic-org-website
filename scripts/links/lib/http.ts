export class RateLimited extends Error {
  override name = "RateLimited";
}

export interface PoliteOptions {
  gapMs: number;
  retries?: number;
  backoffMs?: number;
  maxWaitMs?: number;
  timeoutMs?: number;
  userAgent?: string;
  fetch?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
}

export const userAgent =
  "ethereumclassic.org link archive (+https://github.com/ethereumclassic/ethereumclassic-org-website)";

const realSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export class Polite {
  private last = 0;
  private readonly o: Required<PoliteOptions>;
  sent = 0;

  constructor(options: PoliteOptions) {
    this.o = {
      retries: 4,
      backoffMs: 5_000,
      maxWaitMs: 300_000,
      timeoutMs: 30_000,
      userAgent,
      fetch: (input, init) => fetch(input, init),
      sleep: realSleep,
      ...options,
    };
  }

  private async pace(): Promise<void> {
    // The turn is taken before the wait, so callers side by side keep the gap too.
    const now = Date.now();
    const turn = Math.max(now, this.last + this.o.gapMs);
    this.last = turn;
    if (turn > now) await this.o.sleep(turn - now);
  }

  async get(url: string, init: RequestInit = {}): Promise<Response> {
    let lastError: unknown;
    let limited = false;
    for (let attempt = 0; attempt <= this.o.retries; attempt++) {
      await this.pace();
      this.sent++;
      try {
        const response = await this.o.fetch(url, {
          ...init,
          headers: { "user-agent": this.o.userAgent, ...(init.headers ?? {}) },
          signal: AbortSignal.timeout(this.o.timeoutMs),
        });
        if (response.status !== 429 && response.status < 500) return response;
        limited = response.status === 429;
        lastError = new Error(`HTTP ${response.status}`);
        const after = Number(response.headers.get("retry-after"));
        await response.body?.cancel().catch(() => undefined);
        if (attempt === this.o.retries) break;
        const backoff = this.o.backoffMs * 2 ** attempt;
        await this.o.sleep(
          Math.min(this.o.maxWaitMs, Number.isFinite(after) && after > 0 ? after * 1000 : backoff),
        );
      } catch (error) {
        lastError = error;
        limited = false;
        if (attempt === this.o.retries) break;
        await this.o.sleep(Math.min(this.o.maxWaitMs, this.o.backoffMs * 2 ** attempt));
      }
    }
    if (limited) throw new RateLimited(`${new URL(url).host} keeps answering 429`);
    throw lastError instanceof Error ? lastError : new Error(String(lastError));
  }
}
