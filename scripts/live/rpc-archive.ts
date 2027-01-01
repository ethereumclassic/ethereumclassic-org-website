// pnpm rpc:archive probes every RPC endpoint in content for archive state and writes archive: true
// or false beside it. Endpoints on one host are probed in turn to avoid rate limits.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { contentRoot, projectPath } from "../../src/content-root";
import { endpointKey } from "../../src/live/rpc-state";
import {
  ARCHIVE_PROBES,
  type ArchiveProbe,
  probeArchive,
  probeEndpoint,
} from "../../src/live/rpcs";
import { splitFrontmatter } from "../../src/loaders/frontmatter";

export interface ListedEndpoint {
  file: string;
  section: "rpc" | "endpoints";
  url: string;
  network: string;
}

export type ArchiveOutcome = ListedEndpoint & ArchiveProbe;

const FRONTMATTER = /^---\n([\s\S]*?)\n---/;

export function frontmatter(text: string, file: string): Record<string, unknown> | undefined {
  try {
    return splitFrontmatter(text, file).data;
  } catch {
    return;
  }
}

const list = (value: unknown): Record<string, unknown>[] =>
  Array.isArray(value)
    ? value.filter((v): v is Record<string, unknown> => typeof v === "object" && v !== null)
    : [];

const httpUrl = (value: unknown): value is string =>
  typeof value === "string" && /^https?:\/\//.test(value);

export function projectEndpoints(file: string, data: Record<string, unknown>): ListedEndpoint[] {
  const categories = Array.isArray(data.categories) ? data.categories : [];
  const rpc = data.rpc as { endpoints?: unknown } | undefined;
  if (!categories.includes("rpc") || !rpc) return [];
  return list(rpc.endpoints).flatMap((e) =>
    httpUrl(e.url)
      ? [
          {
            file,
            section: "rpc" as const,
            url: e.url,
            network: typeof e.network === "string" ? e.network : "mainnet",
          },
        ]
      : [],
  );
}

export function networkPageEndpoints(
  file: string,
  network: string,
  data: Record<string, unknown>,
): ListedEndpoint[] {
  return list(data.endpoints).flatMap((e) =>
    httpUrl(e.url) && e.kind !== "ws"
      ? [{ file, section: "endpoints" as const, url: e.url, network }]
      : [],
  );
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function setArchive(
  text: string,
  section: ListedEndpoint["section"],
  url: string,
  archive: boolean,
): string {
  const match = FRONTMATTER.exec(text);
  if (!match) return text;
  const lines = match[0].split("\n");
  const start = lines.findIndex((l) => l.startsWith(`${section}:`));
  if (start < 0) return text;
  const after = lines.findIndex((l, i) => i > start && /^\S/.test(l));
  const end = after < 0 ? lines.length : after;
  const entry = new RegExp(`\\{url: ("?)${escapeRegExp(url)}\\1((?:, [^{}]*?)?)\\}`, "g");
  const block = lines
    .slice(start, end)
    .join("\n")
    .replace(entry, (_, quote: string, rest: string) => {
      const others = rest.replace(/, archive: (true|false)/, "");
      return `{url: ${quote}${url}${quote}${others}, archive: ${archive}}`;
    });
  const head = [...lines.slice(0, start), block, ...lines.slice(end)].join("\n");
  return head + text.slice(match[0].length);
}

/**
 * Wait before each balance request, spaced for the tightest keyless limit, five a minute on
 * tatum.io.
 */
export const LISTED_GAP_MS = 15_000;

export async function probeListed(
  url: string,
  chainId: number | undefined,
  fetcher: typeof fetch = globalThis.fetch.bind(globalThis),
  gapMs = LISTED_GAP_MS,
): Promise<ArchiveProbe> {
  if (chainId === undefined || !ARCHIVE_PROBES[chainId])
    return { details: [`no probe for chain ${chainId ?? "unknown"}`] };
  const ctx = { fetch: fetcher, timeoutMs: 6000 };
  const head = await probeEndpoint(ctx, { url }, new Date().toISOString());
  if (!head.up) return { details: [`down, ${head.error ?? "no answer"}`] };
  if (head.chainId !== chainId)
    return { details: [`chain ${head.chainId ?? "unknown"}, expected ${chainId}`] };
  return probeArchive(ctx, url, chainId, gapMs);
}

export async function probeAll(
  endpoints: readonly ListedEndpoint[],
  chainIds: ReadonlyMap<string, number>,
  probe: (url: string, chainId: number | undefined) => Promise<ArchiveProbe> = probeListed,
): Promise<ArchiveOutcome[]> {
  const keyOf = (e: ListedEndpoint) => `${chainIds.get(e.network)} ${endpointKey(e.url)}`;
  const unique = new Map<string, ListedEndpoint>();
  for (const e of endpoints) if (!unique.has(keyOf(e))) unique.set(keyOf(e), e);
  const hosts = new Map<string, ListedEndpoint[]>();
  for (const e of unique.values()) {
    const host = new URL(e.url).host;
    hosts.set(host, [...(hosts.get(host) ?? []), e]);
  }
  const found = new Map<string, ArchiveProbe>();
  await Promise.all(
    [...hosts.values()].map(async (group) => {
      for (const e of group) found.set(keyOf(e), await probe(e.url, chainIds.get(e.network)));
    }),
  );
  return endpoints.map((e) => ({ ...e, ...(found.get(keyOf(e)) ?? { details: [] }) }));
}

async function pages(dir: string): Promise<{ id: string; file: string; text: string }[]> {
  const ids = await readdir(dir).catch(() => [] as string[]);
  const read = await Promise.all(
    ids.map(async (id) => {
      const file = join(dir, id, "index.md");
      const text = await readFile(file, "utf8").catch(() => undefined);
      return text === undefined ? [] : [{ id, file, text }];
    }),
  );
  return read.flat();
}

export async function run(root = contentRoot()): Promise<ArchiveOutcome[]> {
  const networks = await pages(join(root, "wiki", "networks"));
  const projects = await pages(join(root, "wiki", "projects"));
  const chainIds = new Map<string, number>();
  const listed: ListedEndpoint[] = [];
  for (const page of networks) {
    const data = frontmatter(page.text, page.file);
    if (!data) continue;
    if (typeof data.chainId === "number") chainIds.set(page.id, data.chainId);
    listed.push(...networkPageEndpoints(page.file, page.id, data));
  }
  for (const page of projects) {
    const data = frontmatter(page.text, page.file);
    if (data) listed.push(...projectEndpoints(page.file, data));
  }
  const outcomes = await probeAll(listed, chainIds);
  const before = new Map([...networks, ...projects].map((p) => [p.file, p.text]));
  const after = new Map(before);
  for (const o of outcomes)
    if (o.archive !== undefined)
      after.set(o.file, setArchive(after.get(o.file) ?? "", o.section, o.url, o.archive));
  for (const [file, text] of after) if (text !== before.get(file)) await writeFile(file, text);
  return outcomes;
}

if (process.argv[1]?.endsWith("scripts/live/rpc-archive.ts")) {
  const outcomes = await run();
  for (const o of outcomes) {
    const word = o.archive === undefined ? "unknown" : o.archive ? "archive" : "not archive";
    console.log(`${word}\t${o.url}\t${projectPath(o.file)}\t${o.details.join(" | ")}`);
  }
}
