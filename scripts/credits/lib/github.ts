// Keyless GitHub REST calls, one at a time with a pause. Commit logins are cached by sha in
// data/commit-logins.yaml, which must hold no email address.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse, stringify } from "yaml";

export const siteRepo = "ethereumclassic/ethereumclassic-org-website";

export const commitLoginsFile = resolve(
  fileURLToPath(new URL(".", import.meta.url)),
  "../data/commit-logins.yaml",
);

export function readCommitLogins(file = commitLoginsFile): Map<string, string | null> {
  if (!existsSync(file)) return new Map();
  const data = (parse(readFileSync(file, "utf8")) ?? {}) as Record<string, string | null>;
  return new Map(Object.entries(data));
}

export function writeCommitLogins(map: Map<string, string | null>, file = commitLoginsFile): void {
  const sorted = Object.fromEntries([...map.entries()].sort(([a], [b]) => a.localeCompare(b)));
  const head =
    "# The GitHub account GitHub reports as the author of a commit, null where it\n" +
    "# knows none. Written by `pnpm credits`, asked once per commit. Where GitHub\n" +
    "# knows none, the account that opened the pull request can be put in by hand.\n";
  writeFileSync(file, head + stringify(sorted, { lineWidth: 0 }));
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

let last = 0;

export async function politeFetch(url: string, gap = 1000): Promise<Response> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const wait = last + gap - Date.now();
    if (wait > 0) await pause(wait);
    last = Date.now();
    const res = await fetch(url, {
      headers: { "user-agent": "etc-web-neoclassic credits job", accept: "*/*" },
      redirect: "follow",
    });
    if (res.status === 403 || res.status === 429 || res.status >= 500) {
      const reset = Number(res.headers.get("x-ratelimit-reset") ?? 0) * 1000;
      const retryAfter = Number(res.headers.get("retry-after") ?? 0) * 1000;
      const delay = Math.max(retryAfter, reset ? reset - Date.now() : 0, 2000 * 2 ** attempt);
      if (delay > 120_000) return res;
      await pause(delay);
      continue;
    }
    return res;
  }
  return fetch(url);
}

export async function commitLogin(repo: string, sha: string): Promise<string | null | undefined> {
  const res = await politeFetch(`https://api.github.com/repos/${repo}/commits/${sha}`);
  if (res.status === 404 || res.status === 422) return null;
  if (!res.ok) return undefined;
  const data = (await res.json()) as { author?: { login?: string } | null };
  return data.author?.login ?? null;
}
