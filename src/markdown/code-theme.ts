import type { ShikiConfig } from "astro";

const paint = (token: string, scope: string[]) => ({
  scope,
  settings: { foreground: `var(--code-${token})` },
});

export const codeTheme = {
  name: "neoclassic",
  type: "dark",
  fg: "var(--code-text)",
  bg: "var(--code-ground)",
  settings: [
    { settings: { foreground: "var(--code-text)", background: "var(--code-ground)" } },
    paint("comment", ["comment", "punctuation.definition.comment"]),
    paint("string", ["string", "punctuation.definition.string", "markup.inline.raw"]),
    paint("text", ["string.unquoted", "variable", "meta.embedded", "punctuation"]),
    paint("keyword", [
      "keyword",
      "storage",
      "variable.language",
      "punctuation.definition.variable",
      "variable.other.normal.shell",
      "variable.other.bracket.shell",
    ]),
    paint("name", [
      "entity.name",
      "support.function",
      "support.class",
      "markup.heading",
      "punctuation.definition.template-expression",
    ]),
    paint("value", [
      "constant",
      "support.constant",
      "support.type.property-name",
      "entity.other.attribute-name",
      "variable.other.property",
      "variable.other.object.property",
    ]),
  ],
} satisfies ShikiConfig["theme"];
