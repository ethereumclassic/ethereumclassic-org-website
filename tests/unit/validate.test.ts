import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { formatIssue } from "../../src/graph/index-scan";
import { validateContent } from "../../src/graph/validate";
import { brokenRoot, fixtureRoot } from "./helpers";

describe("referential validation", () => {
  const broken = readdirSync(brokenRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  test("every broken tree is refused, with the file named", async () => {
    expect(broken.length).toBeGreaterThan(0);
    for (const name of broken) {
      const { errors } = await validateContent(join(brokenRoot, name));
      expect(errors.map(formatIssue).join("\n")).toContain(`broken/${name}/wiki/`);
    }
  });

  test("the smoke fixture is clean, with a stub note and an orphan warning", async () => {
    const result = await validateContent(fixtureRoot);
    expect(result.errors).toEqual([]);
    expect(result.notes).toEqual(["1 stub, listed at /explore/stubs/"]);
    expect(result.warnings).toEqual([
      "4 orphans, nothing links to them: why-proof-of-work, run-a-node, user-faqs, community-call-1",
    ]);
    expect(result.index?.entries.size).toBe(17);
  });
});
