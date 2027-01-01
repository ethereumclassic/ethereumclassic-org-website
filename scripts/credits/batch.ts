// Recomputes credits.yaml for pages touched by merged PRs. Authors and counts come from git since
// the landing tag, so it needs a full clone. New logins are not cached: the batch may only push
// sidecars.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { landingRef } from "./index";
import { type ComputeOptions, computeCredits } from "./lib/compute";
import { pageOf } from "./lib/pages";
import { editsPage } from "./lib/prs";

export interface MergedPr {
  number: number;
  files: string[];
}

export type CreditPrsOptions = Omit<ComputeOptions, "pages" | "landing"> & {
  landing?: string;
};

export interface CreditPrsResult {
  changed: { page: string; before: string; after: string }[];
}

export async function creditMergedPrs(
  prs: MergedPr[],
  options: CreditPrsOptions,
): Promise<CreditPrsResult> {
  const pages = new Set<string>();
  for (const pr of prs) {
    for (const file of pr.files) {
      const page = pageOf(file);
      if (page && editsPage(page, file) && existsSync(join(options.root, page, "index.md"))) {
        pages.add(page);
      }
    }
  }
  if (pages.size === 0) return { changed: [] };
  const landing = await landingRef(options.root, options.landing);
  if (!landing) return { changed: [] };
  const result = await computeCredits({
    network: true,
    saveLogins: false,
    ...options,
    landing,
    pages: [...pages].sort(),
  });
  return { changed: result.changes };
}
