import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { checkReleases } from "../../src/live/releases";
import { type ClientReleases, newerRelease } from "../../src/live/types";
import { type BatchContext, writeIfChanged } from "./context";
import { HttpError } from "./http";

const through =
  (http: BatchContext["http"]): typeof fetch =>
  async (input) => {
    try {
      return new Response((await http.get(String(input))).body);
    } catch (error) {
      if (error instanceof HttpError) return new Response(null, { status: error.status });
      throw error;
    }
  };

export async function runReleases(
  ctx: BatchContext,
  options: { check?: () => Promise<ClientReleases> } = {},
): Promise<string> {
  const { clients } = await (options.check?.() ??
    checkReleases({ fetch: through(ctx.http), timeoutMs: 15_000, now: ctx.now }));
  const written: string[] = [];
  for (const [id, live] of Object.entries(clients)) {
    const folder = join(ctx.content, "wiki", "projects", id);
    if (!(await readFile(join(folder, "index.md"), "utf8").catch(() => undefined))) continue;
    const path = join(folder, "data.yaml");
    const data = (parse(await readFile(path, "utf8").catch(() => "")) ?? {}) as {
      latestRelease?: { tag: string; date?: string };
    };
    const newer = newerRelease(live, data.latestRelease);
    if (!newer) continue;
    const { tag, date, url } = newer;
    await writeIfChanged(path, stringify({ ...data, latestRelease: { tag, date, url } }));
    written.push(`${id} ${tag}`);
  }
  return `releases: ${Object.keys(clients).length} clients, ${written.join(", ") || "none newer"}`;
}
