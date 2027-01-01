import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterAll, describe, expect, test } from "vitest";
import { devArguments, heapSize, ranOutOfMemory } from "../../scripts/dev";
import { type CodeFingerprints, codeFingerprints } from "../../src/loaders/code-fingerprint";

describe("pnpm dev", () => {
  test("serves English unless asked for more, and passes the rest on", () => {
    expect(devArguments([], {})).toEqual({ locales: "en", rest: [] });
    expect(devArguments(["--port", "4400", "--locales", "en,ja", "--host"], {})).toEqual({
      locales: "en,ja",
      rest: ["--port", "4400", "--host"],
    });
    expect(devArguments(["--locales=he"], { NEOCLASSIC_LOCALES: "ja" }).locales).toBe("he");
    expect(devArguments([], { NEOCLASSIC_LOCALES: "ja" }).locales).toBe("ja");
    expect(devArguments(["--locales", "all"], {}).locales.split(",")).toContain("zh");
    expect(() => devArguments(["--locales", "xx"], {})).toThrow(/xx/);
  });

  test("takes half the memory for the heap, from 2 GB to 5 GB", () => {
    expect([2, 8, 64].map((gb) => heapSize(gb * 2 ** 30))).toEqual([2048, 4096, 5120]);
  });

  test("starts again only after running out of memory", () => {
    expect(ranOutOfMemory(null, "SIGABRT")).toBe(true);
    expect(ranOutOfMemory(134, null)).toBe(true);
    expect(ranOutOfMemory(1, null)).toBe(false);
    expect(ranOutOfMemory(null, "SIGKILL")).toBe(false);
  });
});

describe("code fingerprints", () => {
  const roots: string[] = [];
  afterAll(() => {
    for (const root of roots) rmSync(root, { recursive: true });
  });

  const project = (changed: Record<string, string> = {}) => {
    const root = mkdtempSync(join(tmpdir(), "fingerprint-"));
    roots.push(root);
    const files = {
      "src/content.config.ts": 'import "./schemas/fork";',
      "src/schemas/fork.ts": "",
      "src/markdown/figures.ts": "",
      "src/markdown/directives.ts": 'import { Video } from "../components/Video";',
      "src/components/Video.tsx": "",
      ...changed,
    };
    for (const [file, text] of Object.entries(files)) {
      mkdirSync(dirname(join(root, file)), { recursive: true });
      writeFileSync(join(root, file), text);
    }
    return codeFingerprints(root);
  };
  const same = (a: CodeFingerprints, b: CodeFingerprints) =>
    (["entry", "render", "directives"] as const).filter((key) => a[key] === b[key]);

  test("change only for the entries an edit can change", () => {
    const before = project();
    expect(same(before, project())).toEqual(["entry", "render", "directives"]);
    expect(same(before, project({ "src/components/Video.tsx": "//" }))).toEqual([
      "entry",
      "render",
    ]);
    expect(same(before, project({ "src/schemas/fork.ts": "//" }))).toEqual([
      "render",
      "directives",
    ]);
    expect(same(before, project({ "src/markdown/figures.ts": "//" }))).toEqual(["entry"]);
  });
});
