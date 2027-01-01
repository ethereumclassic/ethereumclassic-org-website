// Use GitHub releases, not releases.atom, which does not tell a bare tag from a release.

import { fill } from "../i18n/format";
import { isPrerelease, isRelease } from "../links/release";
import { getJson, record, type SourceContext } from "./readers/http";
import { type FollowedClient, followedClients } from "./release-repos";
import { type ClientRelease, type ClientReleases, commandSafe, nixHash } from "./types";

/** GitHub allows 60 requests an hour without a key, and a check takes one for each client. */
export const RELEASES_EVERY_MS = 55 * 60_000;

export function releaseFiles(
  tag: string,
  assets: unknown,
  files: FollowedClient["files"],
): { file: string; sums?: string; hash?: string } | undefined {
  if (!files || !Array.isArray(assets)) return;
  const names = assets.map((a) => record(a).name).filter((n) => typeof n === "string");
  const find = (pattern: string, file = "") => {
    const text = fill(pattern, { tag, version: tag.replace(/^v/, ""), file });
    const exact = text.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace("*", "[0-9a-f]+");
    const found = names.filter((name) => new RegExp(`^${exact}$`).test(name));
    return found.length === 1 ? found[0] : undefined;
  };
  const file = find(files.archive);
  const sums = file && files.sums && find(files.sums, file);
  // These end up in a command people paste into a shell.
  if (!file || (files.sums && !sums) || ![tag, file, sums || "none"].every(commandSafe)) return;
  const digest = String(record(assets.find((a) => record(a).name === file)).digest);
  const hash = `sha256-${Buffer.from(digest.replace(/^sha256:/, ""), "hex").toString("base64")}`;
  return { file, ...(sums ? { sums } : {}), ...(nixHash(hash) ? { hash } : {}) };
}

export function readRelease(
  raw: unknown,
  files?: FollowedClient["files"],
): ClientRelease | undefined {
  const { tag_name: tag, html_url: url, published_at: at, draft, prerelease, assets } = record(raw);
  if (typeof tag !== "string" || typeof url !== "string" || typeof at !== "string") return;
  if (draft === true || prerelease === true || isPrerelease(tag) || !isRelease(url)) return;
  if (Number.isNaN(Date.parse(at))) return;
  return {
    tag,
    url,
    date: new Date(at).toISOString().slice(0, 10),
    ...releaseFiles(tag, assets, files),
  };
}

export async function checkReleases(
  ctx: SourceContext,
  previous?: ClientReleases,
): Promise<ClientReleases> {
  const now = ctx.now ?? new Date();
  if (previous && now.getTime() - Date.parse(previous.checkedAt) < RELEASES_EVERY_MS)
    return previous;
  const asked = await Promise.all(
    followedClients.map(async ({ id, repo, files }) => {
      const api = `https://api.github.com/repos/${repo}/releases/latest`;
      try {
        return { id, answered: true, release: readRelease(await getJson(ctx, api), files) };
      } catch (error) {
        const none = error instanceof Error && error.message.endsWith(" 404");
        return { id, answered: none, release: none ? undefined : previous?.clients[id] };
      }
    }),
  );
  if (!asked.some((a) => a.answered)) throw new Error("GitHub gave no releases");
  return {
    checkedAt: now.toISOString(),
    clients: Object.fromEntries(asked.flatMap((a) => (a.release ? [[a.id, a.release]] : []))),
  };
}
