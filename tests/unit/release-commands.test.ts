import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, test } from "vitest";
import type { BatchContext } from "../../scripts/batch/context";
import { runReleases } from "../../scripts/batch/releases";
import { followedClients } from "../../src/live/release-repos";
import { releaseFiles } from "../../src/live/releases";
import { parseReleases } from "../../src/live/types";
import { canFill, optionNames, pqaiClients, releaseParts } from "../../src/pqai/clients";

const files = (id: string) => followedClients.find((c) => c.id === id)?.files;
const assets = (...names: string[]) => names.map((name) => ({ name }));

describe("a release's files", () => {
  test("are found under each client's usual names", () => {
    const geth = "geth-linux-amd64-1.17.12-etc.1-5a7af0c0.tar.gz";
    const cases = [
      [
        "besu-etc-plugin",
        "26.6.1-etc",
        "besu-etc-26.6.1-etc.tar.gz",
        "besu-etc-26.6.1-etc.tar.gz.sha256",
      ],
      [
        "core-geth",
        "v1.12.23",
        "core-geth-linux-v1.12.23.zip",
        "core-geth-linux-v1.12.23.zip.sha256",
      ],
      ["fukuii", "v1.0.1", "fukuii-1.0.1.tgz", "SHA256SUMS.txt"],
      ["geth-classic", "v1.17.12-etc.1", geth, "checksums.txt"],
      ["nethermind-etc-plugin", "v2.3.0.2", "nethermind-etc-v2.3.0.2-linux-x64.zip", "SHA256SUMS"],
    ] as const;
    for (const [id, tag, file, sums] of cases)
      expect(
        releaseFiles(tag, assets("other.zip", `${geth}.sha256`, file, sums), files(id)),
        id,
      ).toEqual({ file, sums });
  });

  test("need no checksum file where the client publishes none", () => {
    const file = "retc-v0.1.0-x86_64-unknown-linux-gnu.tar.gz";
    const names = assets("retc-v0.1.0-aarch64-apple-darwin.tar.gz", file);
    const found = releaseFiles("v0.1.0", names, files("retc"));
    expect(found).toEqual({ file });
    const release = {
      tag: "v0.1.0",
      date: "2026-12-31",
      url: "https://github.com/reth-etc/retc/releases/tag/v0.1.0",
      ...found,
    };
    const doc = { checkedAt: "2027-01-01T00:00:00Z", clients: { retc: release } };
    expect(parseReleases(doc)).toEqual(doc);
  });

  test("carry the archive's digest as Nix writes it", () => {
    const digest = "sha256:a2cc3edb3b92c6def7e89d732c136b8a759ff01126dbb6f60cb9e1132264e4a0";
    const file = { name: "core-geth-linux-v1.12.23.zip", digest };
    const sums = { name: "core-geth-linux-v1.12.23.zip.sha256" };
    expect(releaseFiles("v1.12.23", [file, sums], files("core-geth"))?.hash).toBe(
      "sha256-osw+2zuSxt736J1zLBNrinWf8BEm27b2DLnhEyJk5KA=",
    );
  });

  test("are left out when one is missing, renamed or unsafe in a shell", () => {
    const fukuii = files("fukuii");
    expect(releaseFiles("v1.0.2", assets("fukuii-1.0.2.tgz"), fukuii)).toBeUndefined();
    expect(
      releaseFiles("v1.0.2", assets("fukuii-1.0.1.tgz", "SHA256SUMS.txt"), fukuii),
    ).toBeUndefined();
    const bad = "v1;reboot";
    expect(
      releaseFiles(bad, assets("fukuii-1;reboot.tgz", "SHA256SUMS.txt"), fukuii),
    ).toBeUndefined();
    expect(releaseFiles("v1", undefined, fukuii)).toBeUndefined();
  });
});

const every = pqaiClients.flatMap(({ id, methods }) =>
  Object.entries(methods).map(([way, { get, start = "", update = "" }]) => ({
    id,
    way,
    code: [get, start, update].join("\n"),
  })),
);

test("no client's commands name a version of their own", () => {
  for (const { id, way, code } of every)
    expect(code.replaceAll("127.0.0.1", "").replaceAll("0.0.0.0", ""), `${id} ${way}`).not.toMatch(
      /\d+\.\d+\.\d+/,
    );
});

test("every part and option a command names is one the page fills", () => {
  const parts = releaseParts({
    tag: "v1.17.12-etc.1",
    file: "geth-linux-amd64-1.17.12-etc.1-5a7af0c0.tar.gz",
    sums: "checksums.txt",
    hash: "sha256-+RlRvCSjdW+Gq0Ium2OJyFSAz1G3EiDbH9R5LnArd5E=",
  });
  expect(parts).toMatchObject({ version: "1.17.12-etc.1", commit: "5a7af0c0" });
  for (const { id, way, code } of every) {
    for (const [, name = ""] of code.matchAll(/(?<!\$)\{(\w+)\}/g))
      expect(Object.keys(parts), `${id} ${way}`).toContain(name);
    for (const [, name = ""] of code.matchAll(/\{(\w+):/g))
      expect(optionNames, `${id} ${way}`).toContain(name);
    expect(canFill(code, parts), `${id} ${way}`).toBe(true);
  }
  expect(canFill("{hash}", releaseParts({ tag: "v1" }))).toBe(false);
});

test("a guide a way links to is a post here", () => {
  for (const { id, methods } of pqaiClients)
    for (const { guide } of Object.values(methods))
      if (guide)
        expect(existsSync(join("content", guide, "index.md")), `${id} ${guide}`).toBe(true);
});

describe("the batch's releases step", () => {
  const content = mkdtempSync(join(tmpdir(), "releases-"));
  afterAll(() => rmSync(content, { recursive: true, force: true }));

  test("writes a newer release to the client's data file, beside what is there", async () => {
    const folder = join(content, "wiki/projects/fukuii");
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "index.md"), "---\ntitle: Fukuii\n---\n");
    const data = join(folder, "data.yaml");
    writeFileSync(
      data,
      "reviewed: 2026-12-01\nlatestRelease:\n  tag: v1.0.0\n  date: 2026-12-28\n",
    );
    const url = "https://github.com/chippr-robotics/fukuii/releases/tag/v1.0.1";
    const newest = { tag: "v1.0.1", date: "2026-12-31", url, file: "a", sums: "b" };
    const check = async () => ({
      checkedAt: "2026-12-31T03:00:00Z",
      clients: { fukuii: newest, besu: newest },
    });
    const ctx = { content, env: {}, now: new Date() } as unknown as BatchContext;
    expect(await runReleases(ctx, { check })).toBe("releases: 2 clients, fukuii v1.0.1");
    expect(readFileSync(data, "utf8")).toBe(
      `reviewed: 2026-12-01\nlatestRelease:\n  tag: v1.0.1\n  date: 2026-12-31\n  url: ${url}\n`,
    );
    expect(await runReleases(ctx, { check })).toBe("releases: 2 clients, none newer");
  });
});
