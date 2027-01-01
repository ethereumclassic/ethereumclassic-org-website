import { writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { contentRoot } from "../../src/content-root";
import { formatIssue, scanContent, scanIndex } from "../../src/graph/index-scan";
import { configFromEnv, type Env, type LlmOptions, llmFromEnv } from "../lib/llm";
import type { Context, Issue, Job, Options } from "./job";
import { jobs } from "./jobs/index";
import {
  changedFiles,
  gitDirty,
  outsideChanges,
  outsideState,
  projectPath,
  readChecked,
  readText,
  readWork,
  restore,
  snapshotTree,
  trackedByGit,
  type WorkManifest,
  workDirFor,
  writeChecked,
  writeWork,
} from "./work";

export interface RunSettings {
  cwd?: string;
  root?: string;
  log?: (line: string) => void;
  env?: Env;
  llm?: LlmOptions;
  outside?: boolean;
}

export function jobNamed(name: string | undefined): Job {
  const job = jobs.find((j) => j.name === name);
  if (!job) {
    throw new Error(
      `${name ? `"${name}" is not a job. ` : ""}Jobs: ${jobs.map((j) => j.name).join(", ")}`,
    );
  }
  return job;
}

async function context(options: Options, settings: RunSettings, strict = true): Promise<Context> {
  const cwd = settings.cwd ?? process.cwd();
  const root = resolve(cwd, settings.root ?? contentRoot());
  let index: Context["index"];
  if (strict) index = await scanIndex(root);
  else index = (await scanContent(root)).index;
  return { cwd, root, index, options, log: settings.log ?? ((line) => console.log(line)) };
}

export interface PrepareResult {
  dir: string;
  manifest: WorkManifest;
}

export async function prepare(
  jobName: string,
  options: Options,
  settings: RunSettings = {},
): Promise<PrepareResult> {
  const job = jobNamed(jobName);
  const ctx = await context(options, settings);
  if (!options.force) await refuseUnchecked(job, options, ctx);
  const prepared = await job.prepare(ctx);
  const allowed: Record<string, string | null> = {};
  for (const path of prepared.allowed) allowed[path] = await readText(resolve(ctx.cwd, path));
  const manifest: WorkManifest = {
    job: job.name,
    name: job.workName(options),
    created: new Date().toISOString(),
    root: projectPath(ctx.root, ctx.cwd),
    options,
    items: prepared.items,
    allowed,
    snapshot: await snapshotTree(ctx.root, ctx.cwd),
    outside: settings.outside === false ? undefined : await outsideState(ctx.root, ctx.cwd),
  };
  const dir = await writeWork(manifest, prepared.readable, ctx.cwd);
  for (const [name, text] of Object.entries(prepared.extras ?? {})) {
    await writeFile(join(dir, name), text);
  }
  ctx.log(
    `${job.name}: ${prepared.items.length} item${prepared.items.length === 1 ? "" : "s"} in ${projectPath(dir, ctx.cwd)}/work.md`,
  );
  return { dir, manifest };
}

export interface CheckResult {
  issues: Issue[];
  kept: string[];
  dropped: string[];
  stamped?: string;
}

export async function check(
  jobName: string,
  options: Options,
  settings: RunSettings = {},
): Promise<CheckResult> {
  const job = jobNamed(jobName);
  const cwd = settings.cwd ?? process.cwd();
  const manifest = await readWork(job.workName(options), cwd);
  const runOnce = async (): Promise<{ issues: Issue[]; changed: string[]; ctx: Context }> => {
    const ctx = await context(
      manifest.options,
      { ...settings, root: resolve(cwd, manifest.root) },
      false,
    );
    const changed = await changedFiles(manifest.snapshot, ctx.root, cwd);
    const issues: Issue[] = [];
    for (const file of changed) {
      if (!(file in manifest.allowed)) {
        issues.push({ file, message: "changed, but the work list does not allow this file" });
      }
    }
    if (manifest.outside) {
      const now = (await outsideState(ctx.root, cwd)) ?? {};
      for (const file of outsideChanges(manifest.outside, now)) {
        if (file in manifest.allowed) continue;
        issues.push({
          file,
          message: "changed outside content/ during the run, the job may not touch it",
        });
      }
    }
    const { issues: scanIssues } = await scanContent(ctx.root);
    for (const issue of scanIssues) {
      const file = projectPath(resolve(cwd, issue.file), cwd);
      if (changed.includes(file)) issues.push({ file, message: formatIssue(issue) });
    }
    const allowedChanged = changed.filter((f) => f in manifest.allowed);
    issues.push(...(await job.check(ctx, manifest, allowedChanged)));
    return { issues, changed, ctx };
  };
  let { issues, changed, ctx } = await runOnce();
  const dropped: string[] = [];
  if (options["drop-failed"] && issues.length) {
    const failing = new Set(issues.map((i) => i.file));
    const toRestore = new Set<string>();
    for (const file of failing) {
      if (!(file in manifest.allowed)) continue;
      for (const member of job.group(manifest, file)) toRestore.add(member);
    }
    for (const file of toRestore) {
      await restore(manifest, file, cwd);
      dropped.push(file);
    }
    ({ issues, changed, ctx } = await runOnce());
  }
  if (!issues.length) {
    await writeChecked(manifest.name, await snapshotTree(resolve(cwd, manifest.root), cwd), cwd);
  }
  const failed = new Set(issues.map((i) => i.file));
  const kept = changed.filter((f) => !failed.has(f));
  const stamped = job.stamp ? await job.stamp(ctx, manifest, kept, issues) : undefined;
  return { issues, kept, dropped: dropped.sort(), ...(stamped ? { stamped } : {}) };
}

export function printCheck(result: CheckResult, log: (line: string) => void): void {
  for (const file of result.dropped) log(`dropped ${file}`);
  for (const issue of result.issues) log(`${issue.file}: ${issue.message}`);
  if (result.stamped) log(result.stamped);
  log(
    result.issues.length
      ? `${result.issues.length} problem${result.issues.length === 1 ? "" : "s"}, ${result.kept.length} file${result.kept.length === 1 ? "" : "s"} pass`
      : `ok, ${result.kept.length} changed file${result.kept.length === 1 ? "" : "s"} pass`,
  );
}

export async function runJob(
  jobName: string,
  options: Options,
  settings: RunSettings = {},
): Promise<{ summary: string; check?: CheckResult }> {
  const job = jobNamed(jobName);
  const log = settings.log ?? ((line: string) => console.log(line));
  const cwd = settings.cwd ?? process.cwd();
  const { dir, manifest } = await prepare(jobName, options, settings);
  const brief = `agents/${job.name}.md`;
  if (!options.api) {
    const text = (await readText(resolve(cwd, brief))) ?? `(missing ${brief})`;
    const flags = Object.entries(options)
      .filter(([key, value]) => key !== "api" && value !== undefined && value !== false)
      .map(([key, value]) => (value === true ? `--${key}` : `--${key} ${value}`))
      .join(" ");
    log("");
    log(`Work list: ${projectPath(join(dir, "work.md"), cwd)}`);
    log(`When done: pnpm agent:check ${job.name}${flags ? ` ${flags}` : ""}`);
    log("");
    log(text);
    return { summary: "prepared for a harness" };
  }
  const ctx = await context(options, settings);
  const llm = llmFromEnv(settings.env ?? process.env, settings.llm);
  let summary: string;
  if (llm) {
    log(`${job.name}: working ${manifest.items.length} items with ${llm.provider} ${llm.model}`);
    summary = await job.api(ctx, manifest, llm);
  } else {
    const config = configFromEnv(settings.env ?? process.env);
    log(
      `${job.name}: no model (${"missing" in config ? config.missing : "unknown"}), running the keyless path`,
    );
    summary = await job.offline(ctx, manifest);
  }
  log(summary);
  const result = await check(jobName, { ...options, "drop-failed": true }, settings);
  printCheck(result, log);
  return { summary, check: result };
}

export { workDirFor };

/**
 * Prepare takes the current files as the baseline to check against and restore, so it refuses over
 * unchecked edits (they would pass unnoticed) unless --force.
 */
async function refuseUnchecked(job: Job, options: Options, ctx: Context): Promise<void> {
  let changed: string[];
  if (await trackedByGit(ctx.root)) {
    changed = ((await gitDirty(ctx.root)) ?? []).map((p) => projectPath(p, ctx.cwd));
  } else {
    const name = job.workName(options);
    let previous: WorkManifest;
    try {
      previous = await readWork(name, ctx.cwd);
    } catch {
      return;
    }
    const baseline = (await readChecked(name, ctx.cwd)) ?? previous.snapshot;
    changed = await changedFiles(baseline, resolve(ctx.cwd, previous.root), ctx.cwd);
  }
  if (!changed.length) return;
  const shown = changed.slice(0, 5).join(", ") + (changed.length > 5 ? ", ..." : "");
  throw new Error(
    `${job.name}: content has unchecked changes (${shown}). Run pnpm agent:check ${job.name} and commit or drop them, or pass --force to prepare over them.`,
  );
}
