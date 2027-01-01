// pnpm credits [path...] [--since <sha>] [--dry-run] [--landing <ref>] [--offline]
//
// Recomputes credits.yaml for every page, or for the pages named, or for the
// pages touched after a commit. Each page starts from its credits.yaml at the
// landing and gains its `authors` and the pull requests merged since. Manual
// entries stay, and a derived entry edited by hand turns manual and stays.
// `--dry-run` prints the diff and writes nothing. `--offline` makes no
// network call. Person avatars are fetched once into the person's folder, and
// the avatars of logins credited without a person page into
// content/data/avatars/. See docs/history.md.

import { parseArgs } from "node:util";
import { repoRoot } from "../lib/root";
import { creditedLogins, fetchAvatars, fetchLoginAvatars } from "./lib/avatars";
import { type ComputeResult, computeCredits } from "./lib/compute";
import { git } from "./lib/git";
import { listPages, pageOf, readPersons, selectPages } from "./lib/pages";

export const landingTag = "neoclassic-landing";

export async function landingRef(root: string, given?: string): Promise<string | undefined> {
  if (given) return given;
  try {
    return (
      (await git(root, ["rev-parse", "--verify", "--quiet", `refs/tags/${landingTag}`])).trim() ||
      undefined
    );
  } catch {
    return undefined;
  }
}

function diff(before: string, after: string): string {
  const a = before ? before.trimEnd().split("\n") : [];
  const b = after ? after.trimEnd().split("\n") : [];
  const setA = new Set(a);
  const setB = new Set(b);
  return [
    ...a.filter((l) => !setB.has(l)).map((l) => `-${l}`),
    ...b.filter((l) => !setA.has(l)).map((l) => `+${l}`),
  ].join("\n");
}

export async function main(argv: string[]): Promise<ComputeResult> {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      since: { type: "string" },
      "dry-run": { type: "boolean", default: false },
      landing: { type: "string" },
      offline: { type: "boolean", default: false },
      "no-avatars": { type: "boolean", default: false },
      root: { type: "string" },
    },
  });
  const root = values.root ?? repoRoot;
  const all = listPages(root);
  let pages = positionals.length ? selectPages(root, all, positionals) : all;
  if (values.since) {
    const touched = new Set(
      (await git(root, ["diff", "--name-only", "-z", values.since, "HEAD", "--", "content"]))
        .split("\0")
        .map((f) => pageOf(f))
        .filter((p): p is string => Boolean(p)),
    );
    pages = pages.filter((p) => touched.has(p));
  }
  const dryRun = values["dry-run"];
  const landing = await landingRef(root, values.landing);
  if (!landing)
    throw new Error(`credits: there is no ${landingTag} tag, fetch it with git fetch --tags`);
  const result = await computeCredits({
    root,
    pages,
    landing,
    dryRun,
    network: !values.offline,
    log: (line) => console.log(line),
  });

  for (const change of result.changes) {
    if (dryRun)
      console.log(`--- ${change.page}/credits.yaml\n${diff(change.before, change.after)}`);
  }
  const r = result.report;
  console.log(
    `credits: ${r.pages} pages, ${r.pagesWithCredits} with credits, ${result.changes.length} files ${dryRun ? "would change" : "changed"}, ` +
      `${r.contributors} contributors, entries ${JSON.stringify(r.entries)}, ${r.turnedManual} turned manual`,
  );
  for (const c of r.conflicts) console.log(`  conflict: ${c}`);
  for (const u of r.unresolved) console.log(`  unresolved: ${u}`);

  if (!values["no-avatars"] && !values.offline && !positionals.length && !values.since) {
    const persons = readPersons(root).filter((p) => p.github.length);
    const avatars = await fetchAvatars(
      root,
      persons.map((p) => ({ person: p.id, login: p.github[0] as string })),
      { dryRun, log: (line) => console.log(line) },
    );
    if (avatars.fetched.length) console.log(`credits: ${avatars.fetched.length} avatars fetched`);
    for (const f of avatars.failed) console.log(`  avatar failed: ${f}`);
    const logins = await fetchLoginAvatars(root, creditedLogins(root), {
      dryRun,
      log: (line) => console.log(line),
    });
    if (logins.fetched.length)
      console.log(`credits: ${logins.fetched.length} login avatars fetched`);
    for (const f of logins.failed) console.log(`  avatar failed: ${f}`);
  }

  return result;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
