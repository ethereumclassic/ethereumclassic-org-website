import { defineHastPlugin, type HastNode } from "satteri";

type Element = Extract<HastNode, { type: "element" }>;
type ElementContent = Element["children"][number];

const longest = 24;

export function flagParts(code: string): { text: string; whole: boolean }[] {
  return code
    .split(/((?<!\S)--?[A-Za-z]\S*)/)
    .map((text, i) => ({ text, whole: i % 2 === 1 && text.length <= longest }))
    .filter((part) => part.text !== "");
}

export const flags = defineHastPlugin({
  name: "neoclassic-flags",
  element: {
    filter: ["code"],
    visit(node, ctx) {
      const parent = ctx.parent(node);
      if (parent?.type === "element" && parent.tagName === "pre") return;
      const [only, ...rest] = node.children;
      if (only?.type !== "text" || rest.length > 0) return;
      const parts = flagParts(only.value);
      if (!parts.some((part) => part.whole)) return;
      const children = parts.map(({ text, whole }): ElementContent => {
        const value = { type: "text", value: text } as const;
        return whole
          ? {
              type: "element",
              tagName: "span",
              properties: { className: ["whitespace-nowrap"] },
              children: [value],
            }
          : value;
      });
      return { ...node, children } as Element;
    },
  },
});
