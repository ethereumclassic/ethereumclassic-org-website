import { creditMergedPrs, type MergedPr } from "../credits/batch";
import { landingRef } from "../credits/index";
import { landedUnits } from "../credits/lib/prs";
import type { BatchContext } from "./context";
import { git } from "./git";

export const batchSubject = "Batch:";

export const batchBaseTrailer = "Batch-Base:";

export async function lastBatchCommit(repo: string): Promise<string | undefined> {
  const out = await git(repo, [
    "log",
    "--first-parent",
    "-1",
    "--format=%H%n%B",
    `--grep=^${batchSubject}`,
    "HEAD",
  ]).catch(() => "");
  const [sha, ...body] = out.trim().split("\n");
  if (!sha) return undefined;
  const base = body
    .map((line) => line.match(/^Batch-Base:\s*([0-9a-f]{7,64})\s*$/)?.[1])
    .find(Boolean);
  if (base) {
    const onLine = await git(repo, ["merge-base", "--is-ancestor", base, sha]).then(
      () => true,
      () => false,
    );
    if (onLine) return base;
  }
  return sha;
}

export async function runCredits(
  ctx: BatchContext,
  options: { network?: boolean } = {},
): Promise<string> {
  const landing = await landingRef(ctx.repo);
  if (!landing) return "credits: skipped, no landing tag yet";
  const since = (await lastBatchCommit(ctx.repo)) ?? landing;
  const units = await landedUnits(ctx.repo, since);
  const prs: MergedPr[] = [];
  for (const unit of units) {
    const subject = (await git(ctx.repo, ["log", "-1", "--format=%s", unit.sha])).trim();
    if (subject.startsWith(batchSubject)) continue;
    prs.push({ number: unit.pr ?? 0, files: unit.files });
  }
  if (!prs.length) return "credits: nothing merged since the last batch";
  const { changed } = await creditMergedPrs(prs, {
    root: ctx.repo,
    network: options.network ?? true,
  });
  return `credits: ${prs.length} merges since ${since.slice(0, 12)}, ${changed.length} credits files changed`;
}
