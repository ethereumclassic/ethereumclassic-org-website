import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { beforeEach, expect, test } from "vitest";
import { historyText, runCharts } from "../../../scripts/batch/charts";
import { type BatchContext, newReport, scanner } from "../../../scripts/batch/context";
import { Http } from "../../../scripts/batch/http";
import type { BackfillFile } from "../../../src/live/history-view";
import { copyFixture } from "../helpers";

const now = new Date("2027-01-03T05:37:00Z");
/** One block every 20 seconds, block 0 at the start of 2026-12-30. */
const genesis = Date.parse("2026-12-30T00:00:00Z") / 1000;
const head = Math.floor((now.getTime() / 1000 - genesis) / 20);

let content: string;
let counted: Record<string, number>;
let down: string[];
let asked: number;

const files: Record<string, [string, number][]> = {
  height: [
    ["2026-12-30", 4319],
    ["2026-12-31", 8639],
  ],
  averageGasPrice: [["2026-12-31", 1]],
  transactionFees: [["2026-12-31", 1]],
  blockTime: [["2026-12-31", 20]],
  blockTimeHigh: [["2026-12-31", 21]],
  supply: [["2026-12-31", 100]],
};

const line = (values: Record<string, number>) => ({
  chart: Object.entries(values).map(([date, value]) => ({ date, value: String(value) })),
});

const fakeFetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = new URL(String(input));
  asked++;
  if (down.includes(url.hostname)) return new Response("down", { status: 503 });
  if (init?.method === "POST") {
    const calls = JSON.parse(String(init.body)) as {
      id: number;
      method: string;
      params: string[];
    }[];
    return Response.json(
      calls.map(({ id, method, params }) => ({
        id,
        result:
          method === "eth_blockNumber"
            ? `0x${head.toString(16)}`
            : {
                number: params[0],
                timestamp: `0x${(genesis + Number(params[0]) * 20).toString(16)}`,
              },
      })),
    );
  }
  if (url.hostname === "etc.blockscout.com") {
    const id = url.pathname.split("/").at(-1);
    if (id === "newBlocks") return Response.json(line(counted));
    if (id === "newTxns") return Response.json(line({ "2027-01-01": 5, "2027-01-02": 0 }));
    return Response.json(line({ "2027-01-01": 1.23456, "2027-01-02": 2 }));
  }
  const rows =
    url.searchParams.get("series") === "supply"
      ? []
      : [
          ["2026-12-31", 9, 9, 9, 9, 24],
          ["2027-01-01", 20.5, 19, 23, 20.1, 24],
          ["2027-01-02", 20.5, 19, 24, 20.2, 24],
        ];
  return Response.json({ daily: rows });
}) as typeof fetch;

const context = (): BatchContext => ({
  repo: join(content, ".."),
  content,
  now,
  http: new Http({ fetch: fakeFetch, retries: 0 }),
  cacheDir: join(content, "..", ".cache"),
  report: newReport(),
  log: () => {},
  env: {},
  scan: scanner(content),
});

const file = (series: string, days: [string, number][]): BackfillFile => ({
  series,
  sources: [{ name: "rpc.etcmc.xyz", url: "https://rpc.etcmc.xyz" }],
  note: "A note.",
  updated: "2027-01-01T00:00:00.000Z",
  days,
});
const daysOf = async (series: string) =>
  JSON.parse(await readFile(join(content, `data/history/${series}.json`), "utf8")).days;

beforeEach(async () => {
  content = await copyFixture();
  counted = { "2027-01-01": 4320, "2027-01-02": 4320 };
  down = [];
  asked = 0;
  await mkdir(join(content, "data/history"), { recursive: true });
  for (const [series, days] of Object.entries(files))
    await writeFile(join(content, `data/history/${series}.json`), historyText(file(series, days)));
});

test("every file takes the days that have ended, and a second run changes nothing", async () => {
  const ctx = context();
  expect(await runCharts(ctx)).toBe("charts: 5 series moved on, to 2027-01-02");
  expect(ctx.report.failed).toEqual([]);
  expect(await daysOf("height")).toEqual([
    ...(files.height ?? []),
    ["2027-01-01", 12959],
    ["2027-01-02", 17279],
  ]);
  expect(await daysOf("averageGasPrice")).toEqual([
    ["2026-12-31", 1],
    ["2027-01-01", 1.2346],
  ]);
  expect((await daysOf("transactionFees")).at(-1)).toEqual(["2027-01-02", 2]);
  expect(await daysOf("blockTime")).toEqual([
    ["2026-12-31", 20],
    ["2027-01-01", 20.1],
    ["2027-01-02", 20.2],
  ]);
  expect((await daysOf("blockTimeHigh")).at(-1)).toEqual(["2027-01-02", 24]);
  expect(asked).toBeLessThan(40);
  expect(await runCharts(context())).toBe("charts: nothing new");
});

test("a day Blockscout has not counted whole waits for a later run", async () => {
  counted["2027-01-02"] = 4000;
  await runCharts(context());
  expect((await daysOf("transactionFees")).at(-1)).toEqual(["2027-01-01", 1.23456]);
  counted["2027-01-02"] = 4320;
  await runCharts(context());
  expect((await daysOf("transactionFees")).at(-1)).toEqual(["2027-01-02", 2]);
});

test("the other node is asked when the first is down, and one dead source stops no other", async () => {
  down = ["rpc.etcmc.xyz", "etc.blockscout.com"];
  const ctx = context();
  await runCharts(ctx);
  const height = JSON.parse(await readFile(join(content, "data/history/height.json"), "utf8"));
  expect(height.days.at(-1)).toEqual(["2027-01-02", 17279]);
  expect(height.sources.at(-1).name).toBe("etc.etcdesktop.com");
  expect((await daysOf("blockTime")).at(-1)).toEqual(["2027-01-02", 20.2]);
  expect(ctx.report.failed).toEqual([
    expect.stringMatching(/answered 503, for averageGasPrice, transactionFees$/),
  ]);
});

test("a series that stops is reported", async () => {
  const ctx = { ...context(), now: new Date("2027-01-08T05:37:00Z") };
  await runCharts(ctx);
  expect(ctx.report.failed.at(-1)).toContain("supply since 2026-12-31");
});
