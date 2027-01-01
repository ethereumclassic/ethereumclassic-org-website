import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { fridgeLines, manifesto } from "../../src/components/layout/fridge-line";
import { locales } from "../../src/i18n/locales";

test("the footer's refrigerator link quotes the manifesto in every language it is in", () => {
  const broken = locales.flatMap(({ code }) => {
    const file = `content/blog/${manifesto}/index${code === "en" ? "" : `.${code}`}.md`;
    if (!existsSync(file)) return code in fridgeLines ? [`${code} has a line and no page`] : [];
    const line = fridgeLines[code];
    return line && readFileSync(file, "utf8").split(line).length === 2 ? [] : [code];
  });
  expect(broken).toEqual([]);
});
