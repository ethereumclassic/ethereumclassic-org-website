import { execFile } from "node:child_process";
import { mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { beforeEach, describe, expect, test } from "vitest";
import { changedPaths, writePatch } from "../../../scripts/batch/git";
import { workDir } from "../helpers";

const exec = promisify(execFile);
const git = async (cwd: string, ...args: string[]) =>
  (await exec("git", ["-C", cwd, ...args])).stdout.trim();

const script = join(process.cwd(), "scripts/batch/publish.ts");
const person = "---\ntitle: Written by a person\n---\n";
const managed = "---\ntitle: Call\nmanaged: cc\n---\n";

describe("publishing a collected patch", () => {
  let origin: string;
  let collect: string;
  let clone: string;
  let out: string;

  async function checkout(name: string): Promise<string> {
    const dir = join(origin, "..", name);
    await exec("git", ["clone", "-q", origin, dir]);
    await git(dir, "config", "user.name", "Batch Test");
    await git(dir, "config", "user.email", "batch@example.org");
    return dir;
  }

  async function write(repo: string, files: Record<string, string>) {
    for (const [path, text] of Object.entries(files)) {
      await mkdir(join(repo, path, ".."), { recursive: true });
      await writeFile(join(repo, path), text);
    }
  }

  async function collected(files: Record<string, string>, message: string) {
    await write(collect, files);
    await writePatch(collect, await changedPaths(collect, ["."]), join(out, "changes.patch"));
    await writeFile(join(out, "message.txt"), message);
  }

  // Plain node, as the workflow runs it, so an import it can't load fails here.
  const publish = (kind: string) => exec("node", [script, out, kind], { cwd: clone });

  const daily = "Batch: 1 file from the daily run\n\nmetrics: recorded\n";

  beforeEach(async () => {
    const root = await workDir("neoclassic-publish-");
    origin = join(root, "origin.git");
    out = join(root, "out");
    await mkdir(out);
    await exec("git", ["init", "-q", "--bare", "-b", "main", origin]);
    collect = await checkout("collect");
    await write(collect, {
      "content/wiki/events/hard-fork/index.md": person,
      "content/wiki/events/community-call-1/index.md": managed,
      "content/data/metrics/2026-10.json": "{}\n",
      "netlify.toml": "[build]\n",
    });
    await git(collect, "add", ".");
    await git(collect, "commit", "-q", "-m", "first");
    await git(collect, "push", "-q", "origin", "HEAD:main");
    clone = await checkout("publish");
  });

  test("the daily patch goes to main as one commit", async () => {
    await collected(
      {
        "content/data/metrics/2026-10.json": '{"month":"2026-10"}\n',
        "content/wiki/events/community-call-1/index.md": `${managed}New.\n`,
        "content/wiki/events/community-call-2/index.md": managed,
        "content/wiki/projects/besu/data.yaml": "a: 1\n",
      },
      daily,
    );
    await publish("daily");
    expect(await git(origin, "log", "--format=%s", "main")).toBe(
      "Batch: 1 file from the daily run\nfirst",
    );
    expect(await git(origin, "show", "main:content/wiki/projects/besu/data.yaml")).toBe("a: 1");
  });

  test("a merge during the run is kept", async () => {
    await collected({ "content/news/a.yaml": "a: 1\n" }, daily);
    await write(collect, { "netlify.toml": "[build]\npublish = 'dist'\n" });
    await git(collect, "commit", "-q", "-m", "merged meanwhile", "netlify.toml");
    await git(collect, "push", "-q", "origin", "HEAD:main");
    await publish("daily");
    expect(await git(origin, "log", "--format=%s", "main")).toBe(
      "Batch: 1 file from the daily run\nmerged meanwhile\nfirst",
    );
  }, 20_000);

  test.each([
    ["a build file", { "netlify.toml": "[build]\ncommand = 'x'\n" }],
    ["a workflow", { ".github/workflows/x.yml": "on: push\n" }],
    ["a page", { "content/wiki/events/hard-fork/index.md": `${managed}Taken over.\n` }],
  ])("the daily patch can't touch %s", async (_, files) => {
    await collected(files as Record<string, string>, daily);
    await expect(publish("daily")).rejects.toThrow(/touches paths it may not/);
    expect(await git(origin, "log", "--format=%s", "main")).toBe("first");
  });

  test("a link is refused, and so is a message that names an author", async () => {
    await mkdir(join(collect, "content/news"), { recursive: true });
    await symlink("../../netlify.toml", join(collect, "content/news/a.yaml"));
    await collected({}, daily);
    await expect(publish("daily")).rejects.toThrow(/not a plain file/);
    await rm(join(collect, "content/news/a.yaml"));
    await git(clone, "reset", "-q", "--hard");
    await collected(
      { "content/news/b.yaml": "a: 1\n" },
      `${daily}\nCo-authored-by: Eve <eve@example.org>\n`,
    );
    await expect(publish("daily")).rejects.toThrow(/names an author/);
  });

  test("the weekly patch goes to its own branch and may change pages", async () => {
    await collected(
      { "content/wiki/events/hard-fork/index.md": `${person}New.\n`, "i18n/ja.lock.json": "{}\n" },
      "Weekly updates, 2026-10-26\n",
    );
    await publish("weekly");
    expect(await git(origin, "log", "--format=%s", "main")).toBe("first");
    expect(await git(origin, "log", "--format=%s", "weekly-updates")).toBe(
      "Weekly updates, 2026-10-26\nfirst",
    );
    await git(clone, "reset", "-q", "--hard", "origin/main");
    await collected({ "src/x.ts": "x\n" }, "Weekly updates, 2026-10-26\n");
    await expect(publish("weekly")).rejects.toThrow(/src\/x\.ts/);
    expect(await readFile(join(out, "message.txt"), "utf8")).toContain("Weekly");
  });
});
