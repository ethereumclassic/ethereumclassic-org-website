import { describe, expect, test } from "vitest";
import { readClientNodes } from "../../src/live/client-nodes";
import { parseClientNodes } from "../../src/live/types";
import {
  flow,
  percent,
  sharesOf,
  split,
  stageCounts,
  stagePaths,
  totalOf,
} from "../../src/pqai/stages";

const counts = {
  "core-geth": 449,
  fukuii: 3,
  getc: 3,
  nethermind: 3,
  retc: 1,
  besu: 6,
  "other-core-geth": 21,
  other: 1,
};
const today = stageCounts(counts);
const topOf = (d: string) =>
  [d.match(/^M([\d.]+)/), d.match(/([\d.]+) [\d.]+Z$|H([\d.]+)V[-\d.]+Z$/)].map((m) =>
    Number(m?.[1] ?? m?.[2]),
  );
const endOf = (d: string) =>
  [d.match(/([\d.]+) [\d.]+H/) ?? d.match(/^M([\d.]+)/), d.match(/H([\d.]+)/)].map((m) =>
    Number(m?.[1]),
  );

describe("the nodes by client", () => {
  const peer = (n: number, client: string, version: string, sync_state = "synced") => ({
    pubkey: `k${n}`,
    client,
    version,
    sync_state,
  });
  const answer = (pages: unknown[]) =>
    (async (url: string) =>
      Response.json(pages[Number(new URL(url).searchParams.get("offset")) / 200])) as typeof fetch;

  test("count each node in sync once, over every page", async () => {
    const first = Array.from({ length: 200 }, (_, n) => peer(n, "core-geth", "1.12.23"));
    const second = [
      peer(0, "core-geth", "1.12.23"),
      peer(200, "core-geth", "1.13.0"),
      peer(201, "fukuii", "1.0.1", "syncing"),
      peer(202, "retc", "0.1.0"),
      peer(203, "gtp2p", ""),
    ];
    const fetch = answer([
      { found: true, peers: first },
      { found: true, peers: second },
    ]);
    const { counts: read } = await readClientNodes({ fetch, timeoutMs: 1000 });
    expect(read).toEqual({ "core-geth": 200, "other-core-geth": 1, retc: 1, other: 1 });
  });

  test("are no count when the list is missing or empty", async () => {
    for (const page of [{ found: false }, { found: true, peers: [] }])
      await expect(readClientNodes({ fetch: answer([page]), timeoutMs: 1000 })).rejects.toThrow();
  });

  test("leave out what is no count in a document", () => {
    const checkedAt = "2026-12-31T00:00:00Z";
    expect(
      parseClientNodes({ checkedAt, counts: { getc: 3, retc: -1, fukuii: 1e9, x: 2 } }),
    ).toEqual({ checkedAt, counts: { getc: 3 } });
    expect(parseClientNodes({ checkedAt, counts: {} })).toBeUndefined();
  });
});

describe("the stages", () => {
  test("put every node without Wasp in the grey part", () => {
    expect(today.grey).toBe(28);
    expect(totalOf(today)).toBe(487);
  });

  test("give each client its share", () => {
    expect(sharesOf("core-geth", today, today).map(percent)).toEqual(["92%", "92%", "49%", "20%"]);
    expect(sharesOf("retc", today, today).map(percent)).toEqual(["0.2%", "0.2%", "12.75%", "20%"]);
  });

  test("split and move nodes without losing one", () => {
    expect(split(459, [1, 1, 1, 1, 1])).toEqual([92, 92, 92, 92, 91]);
    const moved = flow([449, 3, 3, 3, 1], [225, 59, 59, 58, 58]);
    expect(moved.map((row) => row.reduce((a, b) => a + b, 0))).toEqual([449, 3, 3, 3, 1]);
    expect(moved[0]).toEqual([225, 56, 56, 55, 57]);
  });

  test("draw one closed shape for each group, the grey one ending before the third", () => {
    for (const layout of ["wide", "narrow"] as const) {
      const paths = stagePaths(today, today, layout);
      for (const { key, d } of paths.filter((p) => p.d && !p.key.startsWith("line-"))) {
        expect(d, key).toMatch(/^M[^M]+Z$/);
        expect(d, key).not.toMatch(/NaN|undefined/);
        for (const x of [...topOf(d), ...endOf(d)]) {
          expect(x, key).toBeGreaterThanOrEqual(0);
          expect(x, key).toBeLessThanOrEqual(1000);
        }
      }
      const greys = paths.filter((p) => p.to === "grey" && p.d && !p.key.startsWith("line-"));
      expect(greys.map((p) => p.key)).toEqual(["0-grey", "1-grey", "0-grey-grey", "1-grey-end"]);
    }
  });

  test("join both counts along the sides of every band, whichever is larger", () => {
    const later = stageCounts({
      "core-geth": 443,
      fukuii: 2,
      getc: 5,
      nethermind: 3,
      retc: 1,
      other: 29,
    });
    const paths = stagePaths(today, later);
    const d = (key: string) => paths.find((p) => p.key === key)!.d;
    for (const band of ["core-geth", "fukuii", "getc", "nethermind", "retc", "grey"]) {
      expect(topOf(d(`0-${band}-${band}`)), band).toEqual(endOf(d(`0-${band}`)));
      expect(endOf(d(`0-${band}-${band}`)), band).toEqual(topOf(d(`1-${band}`)));
    }
  });

  test("make the third bar as wide as today's, and a dashed line crosses each client in it", () => {
    const paths = stagePaths(today, stageCounts({ "core-geth": 300, retc: 90, besu: 40 }));
    const xs = (stage: string) =>
      paths
        .filter((p) => new RegExp(`^${stage}-[a-z]+(-geth)?$`).test(p.key))
        .flatMap((p) => (p.d ? topOf(p.d) : []));
    expect(Math.abs(Math.max(...xs("1")) - Math.max(...xs("2")))).toBeLessThan(1);
    expect(Math.abs(Math.min(...xs("1")) - Math.min(...xs("2")))).toBeLessThan(1);
    const dashed = (stage: number) =>
      paths.filter((p) => p.key.startsWith(`line-${stage}-`) && p.d).map((p) => p.key.slice(7));
    expect(dashed(1)).toEqual(["lead", "core-geth", "retc", "grey"]);
    expect(dashed(2)).toEqual(["lead", "core-geth", "fukuii", "getc", "nethermind", "retc"]);
  });

  test("have the same keys on a small screen", () => {
    const keys = (layout: "wide" | "narrow") => stagePaths(today, today, layout).map((p) => p.key);
    expect(keys("narrow")).toEqual(keys("wide"));
  });

  test("keep their keys when the count changes", () => {
    const fewer = stageCounts({ "core-geth": 300, getc: 90, besu: 2 });
    const keys = (c: typeof today) => stagePaths(today, c).map((p) => p.key);
    expect(keys(fewer)).toEqual(keys(today));
    for (const { d } of stagePaths(today, fewer)) expect(d).not.toMatch(/NaN|undefined/);
  });
});
