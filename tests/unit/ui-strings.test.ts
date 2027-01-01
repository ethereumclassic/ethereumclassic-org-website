import { describe, expect, test } from "vitest";
import { leaves, textOf } from "../../scripts/i18n/units";
import { blocks, englishBlock, localeBlock } from "../../src/i18n/catalog";
import { locales } from "../../src/i18n/locales";

const slots = (value: unknown) => [...textOf(value).matchAll(/\{(\w+)/g)].map((m) => m[1]);
const count = (value: unknown, mark: string) => textOf(value).split(mark).length - 1;

describe("interface strings", () => {
  test("every language fills the English slots and closes its claims", () => {
    const others = locales.map((l) => l.code).filter((code) => code !== "en");
    const issues = others.flatMap((locale) =>
      blocks.flatMap((block) => {
        const known = new Set([...leaves(englishBlock(block)).values()].flatMap(slots));
        return [...leaves(localeBlock(block, locale))].flatMap(([path, value]) => {
          if (typeof value === "function") return [];
          const strange = slots(value).filter((slot) => !known.has(slot));
          return [
            ...strange.map((slot) => `${locale} ${block}:${path} has {${slot}}`),
            ...(count(value, "[[") === count(value, "]]")
              ? []
              : [`${locale} ${block}:${path} leaves a [[ open`]),
          ];
        });
      }),
    );
    expect(issues).toEqual([]);
  });
});
