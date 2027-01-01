import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { crc32, deflateRawSync } from "node:zlib";
import { beforeEach, describe, expect, test } from "vitest";
import { appliedPatches, runArchive, splitPatch } from "../../../scripts/batch/archive";
import { type BatchContext, newReport, scanner } from "../../../scripts/batch/context";
import { Http } from "../../../scripts/batch/http";
import { commitMessage } from "../../../scripts/batch/run";
import { copyFixture } from "../helpers";

const exec = promisify(execFile);
const git = async (cwd: string, ...args: string[]) =>
  (await exec("git", ["-C", cwd, ...args])).stdout;

const record = (url: string, status: string, since?: string) =>
  `url: ${url}\nstatus: ${status}\n${since ? `since: ${since}\n` : ""}origin: auto\n`;
const fileA = "content/data/archive/aa/aa00000000000001.yaml";
const fileB = "content/data/archive/bb/bb00000000000002.yaml";

function zip(name: string, text: string): Uint8Array {
  const data = Buffer.from(text);
  const packed = deflateRawSync(data);
  const nameBytes = Buffer.from(name);
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(8, 8);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(packed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(20, 4);
  central.writeUInt16LE(20, 6);
  central.writeUInt16LE(8, 10);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(packed.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(nameBytes.length, 28);
  central.writeUInt32LE(0, 42);
  const body = Buffer.concat([local, nameBytes, packed]);
  const dir = Buffer.concat([central, nameBytes]);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(body.length, 16);
  return new Uint8Array(Buffer.concat([body, dir, end]));
}

async function dailyPatch(repo: string, changes: Record<string, string>): Promise<string> {
  for (const [path, text] of Object.entries(changes)) {
    await mkdir(join(repo, path, ".."), { recursive: true });
    await writeFile(join(repo, path), text);
  }
  await git(repo, "add", "-A", "content/data/archive");
  const patch = await git(repo, "diff", "--cached", "--binary");
  await git(repo, "reset", "-q", "--hard", "HEAD");
  return patch;
}

interface Served {
  id: number;
  created: string;
  patch: string;
  branch?: string;
}

function fakeGitHub(served: Served[]) {
  const asked: string[] = [];
  const fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    asked.push(url);
    const auth = new Headers(init?.headers).get("authorization");
    if (url.startsWith("https://api.github.com/repos/etc/site/actions/artifacts?")) {
      if (auth !== "Bearer t0ken") return new Response("", { status: 401 });
      const artifacts = [...served].reverse().map((s) => ({
        id: s.id,
        name: "archive-records",
        expired: false,
        created_at: s.created,
        archive_download_url: `https://api.github.com/repos/etc/site/actions/artifacts/${s.id}/zip`,
        workflow_run: { head_branch: s.branch ?? "main" },
      }));
      return Response.json({ total_count: artifacts.length, artifacts });
    }
    const hit = served.find((s) => url.endsWith(`/artifacts/${s.id}/zip`));
    if (hit) return new Response(Buffer.from(zip("archive-records.patch", hit.patch)));
    return new Response("", { status: 404 });
  }) as typeof globalThis.fetch;
  return { fetch, asked };
}

async function scratchRepo(): Promise<string> {
  const content = await copyFixture();
  const repo = join(content, "..");
  await mkdir(join(repo, "content/data/archive/aa"), { recursive: true });
  await mkdir(join(repo, "content/data/archive/bb"), { recursive: true });
  await writeFile(join(repo, fileA), record("https://a.example/", "unknown"));
  await writeFile(join(repo, fileB), record("https://b.example/", "unknown"));
  await git(repo, "init", "-q", "-b", "main");
  await git(repo, "config", "user.name", "Batch Test");
  await git(repo, "config", "user.email", "batch@example.org");
  await git(repo, "add", "content");
  await git(repo, "commit", "-q", "-m", "fixture");
  return repo;
}

function context(repo: string, fetch: typeof globalThis.fetch, env: Record<string, string>) {
  const http = new Http({ fetch, retries: 0, githubToken: env.GITHUB_TOKEN });
  const ctx: BatchContext = {
    repo,
    content: join(repo, "content"),
    now: new Date("2026-10-28T12:00:00Z"),
    http,
    cacheDir: join(repo, ".cache/batch"),
    report: newReport(),
    log: () => {},
    env,
    scan: scanner(join(repo, "content")),
  };
  return ctx;
}

const env = { GITHUB_TOKEN: "t0ken", GITHUB_REPOSITORY: "etc/site" };
const read = (repo: string, path: string) => readFile(join(repo, path), "utf8");

describe("archive patches in the batch", () => {
  let repo: string;
  beforeEach(async () => {
    repo = await scratchRepo();
  });

  test("applies the daily patch once, and again finds it already in", async () => {
    const patch = await dailyPatch(repo, {
      [fileA]: record("https://a.example/", "alive", "2026-10-28"),
      "content/data/archive/cc/cc00000000000003.yaml": record("https://c.example/", "unknown"),
    });
    const { fetch, asked } = fakeGitHub([{ id: 7, created: "2026-10-28T03:40:00Z", patch }]);
    const ctx = context(repo, fetch, env);
    expect(await runArchive(ctx)).toBe(
      "archive: 1 daily patch, 2 records changed, 0 already in, 0 held",
    );
    expect(await read(repo, fileA)).toBe(record("https://a.example/", "alive", "2026-10-28"));
    expect(await read(repo, "content/data/archive/cc/cc00000000000003.yaml")).toContain(
      "c.example",
    );
    // Until the change is in main, a run takes the patch again.
    expect(await runArchive(context(repo, fetch, env))).toBe(
      "archive: 1 daily patch, 0 records changed, 2 already in, 0 held",
    );
    expect(asked.filter((u) => u.endsWith("/zip"))).toHaveLength(2);
    await git(repo, "add", "content");
    await git(repo, "commit", "-q", "-m", commitMessage(ctx.report, 2, "abcdef0"));
    expect(await appliedPatches(repo)).toEqual([7]);
    expect(await runArchive(context(repo, fetch, env))).toBe("archive: no new daily patch");
  });

  test("refuses a patch that reaches outside the archive records", async () => {
    await writeFile(join(repo, "content/wiki/x.md"), "x\n");
    await git(repo, "add", "content/wiki/x.md");
    const patch = (await git(repo, "diff", "--cached", "--binary")).concat(
      await dailyPatch(repo, { [fileA]: record("https://a.example/", "alive", "2026-10-28") }),
    );
    expect(() => splitPatch(patch)).toThrow(/content\/wiki\/x\.md, outside content\/data\/archive/);
    const { fetch } = fakeGitHub([{ id: 9, created: "2026-10-28T03:40:00Z", patch }]);
    await expect(runArchive(context(repo, fetch, env))).rejects.toThrow(/outside/);
    expect(await read(repo, fileA)).toContain("status: unknown");
  });
});
