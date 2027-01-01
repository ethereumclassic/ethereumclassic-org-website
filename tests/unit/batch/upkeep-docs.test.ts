import { readFile } from "node:fs/promises";
import { expect, test } from "vitest";
import { botFolders, botSidecars, managedEventPrefix } from "../../../scripts/batch/paths";
import { dailySteps } from "../../../scripts/batch/run";
import { weeklySteps } from "../../../scripts/batch/weekly";

const codes = (cell = "") => [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1] as string);

test("docs/upkeep.md lists the steps and paths the jobs really have", async () => {
  const text = await readFile("docs/upkeep.md", "utf8");
  const rows = text
    .split("\n")
    .filter((line) => /^\| `[a-z-]+` \|/.test(line))
    .map((line) => line.split("|").map((cell) => cell.trim()))
    .map(([, step, when, , paths]) => ({ step: codes(step)[0], when, paths: codes(paths) }));
  const steps = (when: string) => rows.filter((r) => r.when === when).map((r) => r.step);
  expect(steps("Daily").sort()).toEqual([...dailySteps].sort());
  expect(steps("Weekly").sort()).toEqual([...weeklySteps].sort());
  expect(rows).toHaveLength(dailySteps.length + weeklySteps.length);
  const daily = new Set(rows.filter((r) => r.when === "Daily").flatMap((r) => r.paths));
  expect([...daily].sort()).toEqual([...botFolders, ...botSidecars, managedEventPrefix].sort());
});
