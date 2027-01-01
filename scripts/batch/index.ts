// pnpm batch [--commit] [--only calls,feeds,...] [--feeds <id>,...]
//            [--calls-clone <dir>] [--allow-dirty] [--offline-credits] [--out <dir>]
// The daily machine-data run. It leaves its changes in the working tree.
// --commit commits them, and --out writes them to a folder as changes.patch,
// message.txt and failed.txt for publish.ts. See docs/upkeep.md.

import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { writePatch } from "./git";
import { runBatch, type StepName, stepNames } from "./run";

export async function main(argv: string[]): Promise<number> {
  const { values } = parseArgs({
    args: argv,
    options: {
      commit: { type: "boolean", default: false },
      only: { type: "string" },
      feeds: { type: "string" },
      "calls-clone": { type: "string" },
      "allow-dirty": { type: "boolean", default: false },
      "offline-credits": { type: "boolean", default: false },
      out: { type: "string" },
      repo: { type: "string", default: process.cwd() },
    },
  });
  const list = (v?: string) =>
    v
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  const steps = list(values.only);
  const unknown = steps?.filter((s) => !(stepNames as readonly string[]).includes(s)) ?? [];
  if (unknown.length)
    throw new Error(`unknown step ${unknown.join(", ")}. Steps: ${stepNames.join(", ")}`);
  const result = await runBatch({
    repo: values.repo,
    steps: steps as StepName[] | undefined,
    commit: values.commit,
    allowDirty: values["allow-dirty"],
    feeds: list(values.feeds),
    callsClone: values["calls-clone"],
    network: !values["offline-credits"],
  });
  if (values.out) {
    const out = resolve(values.out);
    await mkdir(out, { recursive: true });
    await writePatch(resolve(values.repo), result.changed, join(out, "changes.patch"));
    await writeFile(join(out, "message.txt"), result.message);
    await writeFile(
      join(out, "failed.txt"),
      result.report.failed.map((line) => `${line.replace(/\s+/g, " ")}\n`).join(""),
    );
  }
  if (!result.changed.length) console.log("batch: nothing changed, no commit");
  else if (!result.commit)
    console.log(`batch: ${result.changed.length} files changed, not committed`);
  return 0;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error) => {
      console.error(error instanceof Error ? error.message : error);
      process.exit(1);
    });
}
