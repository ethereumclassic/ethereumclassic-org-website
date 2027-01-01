import { describe, expect, test } from "vitest";
import { sourceNames, wordedSources } from "../../src/components/data/figure-sources";
import { formatFigure } from "../../src/components/data/live-format";
import { enabledLocales } from "../../src/i18n/locales";
import { uiPages } from "../../src/i18n/ui-pages";
import { type ChartId, chartGroups, chartSpecs, readBackfill } from "../../src/live/history-view";

const { stats } = uiPages("en");
const notes: Partial<Record<ChartId, string>> = stats.history.notes;

const ownNotes: readonly ChartId[] = [
  "blocksPerDay",
  "blockTimeMax",
  "blockTimeHigh",
  "accounts",
  "accountsPerDay",
  "addresses",
  "pendingTransactions",
];

describe("the stats pages' strings", () => {
  test("name every chart and group once, and no other", () => {
    expect(Object.keys(stats.history.titles).sort()).toEqual(chartSpecs.map((s) => s.id).sort());
    expect(Object.keys(stats.history.groups).sort()).toEqual(
      [...chartGroups.map((g) => g.id), "node-counts"].sort(),
    );
  });

  test("give a recorded figure's chart its record's own note", async () => {
    for (const spec of chartSpecs) {
      if (ownNotes.includes(spec.id)) continue;
      const file = await readBackfill(spec.file ?? spec.series);
      expect(notes[spec.id], spec.id).toBe(file?.note);
    }
  });

  test("have every worded source of the records, in English as the record has it", async () => {
    const files = await Promise.all(chartSpecs.map((s) => readBackfill(s.file ?? s.series)));
    const named = new Set(files.flatMap((f) => f?.sources ?? []).map((s) => s.name));
    const proper = /^(CoinGecko|CoinMarketCap|[\w-]+(\.[\w-]+)+)$/;
    const known = Object.values(wordedSources);
    expect([...named].filter((name) => !proper.test(name) && !known.includes(name))).toEqual([]);
    for (const [name, shown] of Object.entries(sourceNames(stats.sourceNames, "en")))
      expect(shown).toBe(name);
  });
});

test("the market cap reads in every language's own words", () => {
  const cap = (value: number, locale: string) =>
    formatFigure("marketCapUsd", value, locale)
      .replace(/\s/g, " ")
      .replace(/\u200f/g, "");
  expect(cap(767_840_000, "en")).toBe("$767.84 million");
  expect(cap(1_234_000_000, "en")).toBe("$1.23 billion");
  expect(cap(767_840_000, "de")).toBe("767,84 Mio. $");
  expect(cap(767_840_000, "zh")).toBe("US$7.68亿");
  expect(cap(767_840_000, "ja")).toBe("$7億6784万");
  expect(cap(767_840_000, "hi")).toBe("$76.78 करोड़");
  expect(cap(767_840_000, "he")).toBe("767.84 מיליון $");
  for (const { code } of enabledLocales)
    if (code !== "en") expect(cap(767_840_000, code), code).not.toContain("million");
});
