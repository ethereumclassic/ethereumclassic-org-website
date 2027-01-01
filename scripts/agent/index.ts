// pnpm agent <job> [--api] [options]      prepare, then print the brief, or work it with --api
// pnpm agent:prepare <job> [options]      write the work list to .agent/work/<job>/
// pnpm agent:check <job> [--drop-failed]  check the result, put failing items back with --drop-failed
//
// Options: --limit <n>, --ids <a,b>, --since <yyyy-mm-dd>, --force (prepare over
// unchecked content edits), and for translate
// --locale <code> and --scope <path under content/>. NEOCLASSIC_CONTENT picks
// another content root, NEOCLASSIC_AGENT_DIR another work folder. Model access
// for --api is read from the environment, see scripts/lib/llm.ts.

import type { Options } from "./job";
import { jobs } from "./jobs/index";
import { check, prepare, printCheck, runJob } from "./run";

export function parseArgs(argv: readonly string[]): { positional: string[]; options: Options } {
  const positional: string[] = [];
  const options: Options = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? "";
    if (arg === "--") continue;
    if (arg.startsWith("--")) {
      const [key, inline] = arg.slice(2).split("=", 2) as [string, string | undefined];
      const next = argv[i + 1];
      if (inline !== undefined) options[key] = inline;
      else if (next !== undefined && !next.startsWith("--")) {
        options[key] = next;
        i++;
      } else options[key] = true;
    } else positional.push(arg);
  }
  return { positional, options };
}

const flagsWithoutValue = new Set(["api", "drop-failed", "force"]);

function usage(): string {
  return [
    "usage: pnpm agent <job> [--api] [options]",
    "       pnpm agent:prepare <job> [options]",
    "       pnpm agent:check <job> [--drop-failed] [options]",
    "",
    "jobs:",
    ...jobs.map((job) => `  ${job.name.padEnd(10)} ${job.description}`),
  ].join("\n");
}

export async function main(argv: readonly string[]): Promise<number> {
  const { positional, options } = parseArgs(argv);
  // A value-less flag directly before the job name must not swallow it.
  for (const key of flagsWithoutValue) {
    const value = options[key];
    if (typeof value === "string") {
      positional.push(value);
      options[key] = true;
    }
  }
  const [first, second] = positional;
  const command = first === "prepare" || first === "check" ? first : "run";
  const job = command === "run" ? first : second;
  if (!job) {
    console.log(usage());
    return 1;
  }
  if (command === "prepare") {
    await prepare(job, options);
    return 0;
  }
  if (command === "check") {
    const result = await check(job, options);
    printCheck(result, (line) => console.log(line));
    return result.issues.length ? 1 : 0;
  }
  const { check: result } = await runJob(job, options);
  return result?.issues.length ? 1 : 0;
}

const isMain = process.argv[1]?.endsWith("scripts/agent/index.ts");
if (isMain) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (error: Error) => {
      console.error(error.message);
      process.exit(1);
    },
  );
}
