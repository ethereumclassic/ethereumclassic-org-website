/**
 * Public by design: IndexNow checks it by fetching /<key>.txt, so public/ must carry a file of
 * this name.
 */
export const indexNowKey = "2758c0de5338b29f4ad666112b7cccb2";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const STORE_NAME = "indexnow";
export const LIST_KEY = "sitemap";
export const BATCH = 10_000;

export interface ListStore {
  get(key: string, options: { type: "json" }): Promise<unknown>;
  setJSON(key: string, value: unknown): Promise<unknown>;
}

export type PageList = Record<string, string>;

const locs = (xml: string): string[] =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => (m[1] ?? "").trim());

export function parseUrlset(xml: string): PageList {
  const out: PageList = {};
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const body = m[1] ?? "";
    const loc = body.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (!loc) continue;
    out[loc] = body.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? "";
  }
  return out;
}

export function changedPages(previous: PageList | undefined, current: PageList): string[] {
  if (!previous) return Object.keys(current).sort();
  const out = new Set<string>();
  for (const [url, lastmod] of Object.entries(current)) {
    if (previous[url] === undefined || previous[url] !== lastmod) out.add(url);
  }
  for (const url of Object.keys(previous)) if (current[url] === undefined) out.add(url);
  return [...out].sort();
}

export interface PingInput {
  context: string | undefined;
  deployUrl: string;
  site: string;
  key: string | undefined;
  store: ListStore;
  fetch?: typeof fetch;
  log?: (message: string) => void;
}

export type PingResult =
  | { kind: "skipped"; reason: string }
  | { kind: "unchanged" }
  | { kind: "pinged"; urls: number; status: number }
  | { kind: "failed"; status: number };

export async function ping(input: PingInput): Promise<PingResult> {
  const get = input.fetch ?? fetch;
  const log = input.log ?? (() => {});
  if (input.context !== "production") return { kind: "skipped", reason: "not production" };
  const key = input.key?.trim();
  if (!key) return { kind: "skipped", reason: "no key" };
  const site = new URL(input.site);
  const keyLocation = new URL(`/${key}.txt`, site).href;
  const served = await get(keyLocation).then(
    async (r) => (r.ok ? (await r.text()).trim() : ""),
    () => "",
  );
  if (served !== key) return { kind: "skipped", reason: `${keyLocation} does not serve the key` };

  const deploy = new URL(input.deployUrl);
  const onDeploy = (url: string) => {
    const u = new URL(url);
    return new URL(`${u.pathname}${u.search}`, deploy).href;
  };
  const index = await (await get(onDeploy(new URL("/sitemap-index.xml", site).href))).text();
  const current: PageList = {};
  for (const sitemap of locs(index)) {
    Object.assign(current, parseUrlset(await (await get(onDeploy(sitemap))).text()));
  }
  if (Object.keys(current).length === 0) return { kind: "skipped", reason: "empty sitemap" };

  let previous: PageList | undefined;
  try {
    previous = ((await input.store.get(LIST_KEY, { type: "json" })) ?? undefined) as
      | PageList
      | undefined;
  } catch {
    previous = undefined;
  }
  const changed = changedPages(previous, current).filter((u) => new URL(u).host === site.host);
  if (changed.length === 0) {
    await input.store.setJSON(LIST_KEY, current);
    return { kind: "unchanged" };
  }
  let status = 0;
  for (let i = 0; i < changed.length; i += BATCH) {
    const response = await get(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: site.host,
        key,
        keyLocation,
        urlList: changed.slice(i, i + BATCH),
      }),
    });
    status = response.status;
    if (status !== 200 && status !== 202) {
      log(`indexnow: ${INDEXNOW_ENDPOINT} answered ${status}`);
      return { kind: "failed", status };
    }
  }
  await input.store.setJSON(LIST_KEY, current);
  log(`indexnow: submitted ${changed.length} addresses, ${status}`);
  return { kind: "pinged", urls: changed.length, status };
}
