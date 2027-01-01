import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import { beforeAll, describe, expect, test } from "vitest";
import { parse } from "yaml";
import { computeCredits } from "../../../scripts/credits/lib/compute";
import { creditsText, type Entry, sealed } from "../../../scripts/credits/lib/entries";
import type { Filters } from "../../../scripts/credits/lib/filters";
import type { Person } from "../../../scripts/credits/lib/identity";
import { listPages } from "../../../scripts/credits/lib/pages";
import { workDir } from "../helpers";

const run = promisify(execFile);

const people = {
  alice: { name: "Alice Smith", email: "alice@example.com" },
  dora: { name: "Dora Old", email: "77+dora@users.noreply.github.com" },
  hitch: { name: "Hitch", email: "hitch@example.com" },
  bob: { name: "bob", email: "123+bob@users.noreply.github.com" },
  bot: { name: "dependabot[bot]", email: "49699333+dependabot[bot]@users.noreply.github.com" },
  carol: { name: "Carol Jones", email: "456+carolj@users.noreply.github.com" },
  frank: { name: "Frank", email: "789+frank@users.noreply.github.com" },
  maint: { name: "Maint Ainer", email: "999+maint@users.noreply.github.com" },
};

type Who = keyof typeof people;

const persons: Person[] = [
  { id: "alice-smith", title: "Alice Smith", aliases: [], github: ["alice"], names: [] },
  { id: "carol-jones", title: "Carol Jones", aliases: [], github: ["carolj"], names: [] },
];

const filters: Filters = {
  bots: { names: ["*[bot]"], emails: ["*[bot]@users.noreply.github.com"] },
  sharedNames: ["Travis CI"],
};

let root: string;
let day = 0;

async function git(args: string[], who: Who = "hitch"): Promise<string> {
  if (args[0] === "commit" || args[0] === "merge") day++;
  const date = new Date(Date.UTC(2016, 0, 1) + day * 86_400_000 * 30).toISOString();
  const p = people[who];
  const { stdout } = await run("git", ["-C", root, ...args], {
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: p.name,
      GIT_AUTHOR_EMAIL: p.email,
      GIT_COMMITTER_NAME: p.name,
      GIT_COMMITTER_EMAIL: p.email,
      GIT_AUTHOR_DATE: date,
      GIT_COMMITTER_DATE: date,
      GIT_CONFIG_GLOBAL: "/dev/null",
      GIT_CONFIG_NOSYSTEM: "1",
    },
  });
  return stdout.trim();
}

async function put(path: string, text: string): Promise<void> {
  await mkdir(dirname(join(root, path)), { recursive: true });
  await writeFile(join(root, path), text);
}

async function commit(who: Who, message: string): Promise<void> {
  await git(["add", "-A"], who);
  await git(["commit", "-q", "--allow-empty", "-m", message], who);
}

const landedPost = creditsText(
  [
    { person: "alice-smith", role: "author", origin: "git" },
    {
      person: "alice-smith",
      role: "editor",
      from: "2016-01-31",
      to: "2016-03-01",
      edits: 2,
      origin: "git",
    },
    {
      name: "Dora Old",
      role: "editor",
      from: "2016-03-31",
      to: "2016-03-31",
      edits: 1,
      origin: "git",
    },
    {
      github: "bob",
      role: "editor",
      from: "2016-06-29",
      to: "2016-06-29",
      edits: 1,
      origin: "git",
    },
  ].map((e) => sealed(e as Entry)),
  "credits.yaml",
);

beforeAll(async () => {
  root = await workDir("credits-toy-");
  await git(["init", "-q", "-b", "master"]);
  await put("content/blog/post/index.md", "---\ntitle: Post\n---\n\nLine one.\n");
  await commit("bob", "The old site");
  await put(
    "content/blog/post/index.md",
    "---\ntitle: Post\nauthors: [alice-smith]\n---\n\nLine one.\n",
  );
  await put("content/blog/post/credits.yaml", landedPost);
  await put("content/wiki/projects/foo/index.md", "---\ntitle: Foo\n---\n");
  await put("content/wiki/people/alice-smith/index.md", "---\ntitle: Alice Smith\n---\n");
  await commit("hitch", "Rebuild the site");
  await git(["tag", "neoclassic-landing"]);

  await git(["checkout", "-q", "-b", "fix"]);
  await put(
    "content/blog/post/index.md",
    `---\ntitle: Post\nauthors: [alice-smith]\n---\n\nLine one, fixed.\n`,
  );
  await commit("carol", "Fix the post");
  await git(["checkout", "-q", "master"]);
  await git(
    ["merge", "-q", "--no-ff", "-m", "Merge pull request #5 from carolj/fix", "fix"],
    "carol",
  );
  await put("content/wiki/projects/foo/index.md", "---\ntitle: Foo\nsummary: A thing.\n---\n");
  await put("content/wiki/projects/foo/index.de.md", "---\ntitle: Foo\n---\n");
  await git(["add", "-A"], "frank");
  await git(
    [
      "commit",
      "-q",
      "-m",
      "Describe Foo (#6)\n\nCo-authored-by: Carol Jones <456+carolj@users.noreply.github.com>",
    ],
    "frank",
  );
  await put("content/wiki/projects/foo/index.md", "---\ntitle: Foo\nsummary: Bumped.\n---\n");
  await commit("bot", "Bump");
});

async function recompute(extra: Partial<Parameters<typeof computeCredits>[0]> = {}) {
  return computeCredits({
    root,
    pages: listPages(root),
    landing: "neoclassic-landing",
    network: false,
    persons,
    filters,
    commitLogins: new Map(),
    ...extra,
  });
}

const strip = (entries: unknown[]) =>
  (entries as Record<string, unknown>[]).map(({ hash: _h, ...rest }) => rest);

describe("credits on a toy landing", () => {
  test("keeps what the landing credited and adds the pull requests since", async () => {
    const result = await recompute({ dryRun: true });
    expect(strip(result.credits.get("content/blog/post") ?? [])).toEqual([
      { person: "alice-smith", role: "author", origin: "git" },
      {
        person: "alice-smith",
        role: "editor",
        from: "2016-01-31",
        to: "2016-03-01",
        edits: 2,
        origin: "git",
      },
      {
        name: "Dora Old",
        role: "editor",
        from: "2016-03-31",
        to: "2016-03-31",
        edits: 1,
        origin: "git",
      },
      expect.objectContaining({
        person: "carol-jones",
        role: "editor",
        edits: 1,
        origin: "pr",
      }),
      {
        github: "bob",
        role: "editor",
        from: "2016-06-29",
        to: "2016-06-29",
        edits: 1,
        origin: "git",
      },
    ]);
    const foo = strip(result.credits.get("content/wiki/projects/foo") ?? []);
    expect(foo.map((e) => [e.github ?? e.person, e.role, e.locale, e.edits])).toEqual([
      ["carol-jones", "editor", undefined, 1],
      ["frank", "editor", undefined, 1],
      ["carol-jones", "translator", "de", 1],
      ["frank", "translator", "de", 1],
    ]);
  });

  test("nothing changes when nothing was merged", async () => {
    const landed = await recompute({ landing: "HEAD", dryRun: true, pages: ["content/blog/post"] });
    expect(landed.changes).toEqual([]);
  });

  test("a contributor known by name takes the account they use later", async () => {
    await git(["checkout", "-q", "-b", "dora"]);
    await put("content/blog/post/index.md", "---\ntitle: Post\n---\n\nLine one, again.\n");
    await commit("dora", "Another line");
    const result = await recompute({ dryRun: true });
    const post = strip(result.credits.get("content/blog/post") ?? []);
    expect(post.filter((e) => e.github === "dora" || e.name)).toEqual([
      expect.objectContaining({ github: "dora", from: "2016-03-31", edits: 2, origin: "git" }),
    ]);
    await git(["checkout", "-q", "master"]);
  });

  test("a rerun writes nothing, a hand edit turns manual and stays", async () => {
    await recompute();
    expect((await recompute()).changes).toEqual([]);
    const file = join(root, "content/blog/post/credits.yaml");
    const text = await readFile(file, "utf8");
    await writeFile(
      file,
      `${text.replace(/\{ name: Dora Old, role: editor, (.*?)edits: 1,/, "{ name: Dora Old, role: editor, $1edits: 3,")}- { person: alice-smith, role: illustrator, origin: manual }\n`,
    );
    const result = await recompute();
    const post = result.credits.get("content/blog/post") ?? [];
    const dora = post.filter((e) => e.name === "Dora Old");
    expect(dora).toEqual([
      {
        name: "Dora Old",
        role: "editor",
        from: "2016-03-31",
        to: "2016-03-31",
        edits: 3,
        origin: "manual",
      },
    ]);
    expect(post.some((e) => e.role === "illustrator" && e.origin === "manual")).toBe(true);
    expect((await recompute()).changes).toEqual([]);
    const parsed = parse(await readFile(file, "utf8")) as unknown[];
    expect(parsed).toHaveLength(post.length);
  });
});
