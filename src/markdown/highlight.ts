import { codeToTokens } from "shiki";
import { codeTheme } from "./code-theme";

export type CodeLang = "shellscript" | "nix";

export async function codeColours(code: string, lang: CodeLang): Promise<(string | undefined)[]> {
  // The Nix blocks are settings on their own, which the grammar reads only inside a set.
  const [before, after] = lang === "nix" ? ["{\n", "\n}"] : ["", ""];
  const { tokens } = await codeToTokens(before + code + after, { lang, theme: codeTheme });
  const colours = new Array<string | undefined>(code.length);
  for (const { offset, content, color } of tokens.flat())
    for (let i = 0; i < content.length; i++) {
      const at = offset - before.length + i;
      if (at >= 0 && at < code.length && color !== codeTheme.fg) colours[at] = color;
    }
  return colours;
}
