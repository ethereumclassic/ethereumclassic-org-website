import { defineMdastPlugin } from "satteri";

interface HeadingLike {
  type: string;
  depth?: number;
  position?: { start: { offset?: number } };
  children?: HeadingLike[];
}

export function outlineDepths(depths: readonly number[]): number[] {
  const stack: { from: number; to: number }[] = [];
  return depths.map((depth) => {
    while (stack.length > 0 && (stack[stack.length - 1]?.from ?? 0) >= depth) stack.pop();
    const parent = stack[stack.length - 1];
    const to = Math.min(6, parent ? parent.to + 1 : 2);
    stack.push({ from: depth, to });
    return to;
  });
}

const foldTitle = (text: string): string =>
  text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/[^\p{L}\p{N}]+/gu, "");

export function repeatsTitle(heading: string, title: string | undefined): boolean {
  if (!title) return false;
  const folded = foldTitle(title);
  return folded !== "" && foldTitle(heading) === folded;
}

function pageTitle(data: Record<string, unknown>): string | undefined {
  const astro = data.astro as { frontmatter?: { title?: unknown } } | undefined;
  const title = astro?.frontmatter?.title;
  return typeof title === "string" ? title : undefined;
}

export const headingOutline = defineMdastPlugin({
  name: "neoclassic-heading-outline",
  options: { position: true },

  before(root, ctx) {
    const data = ctx.data as Record<string, unknown>;
    const found: HeadingLike[] = [];
    const walk = (node: HeadingLike) => {
      if (node.type === "heading") found.push(node);
      for (const child of node.children ?? []) walk(child);
    };
    walk(root as unknown as HeadingLike);
    const first = found[0];
    if (
      first &&
      first.depth === 1 &&
      ctx.parent(first as never)?.type === "root" &&
      repeatsTitle(ctx.textContent(first as never), pageTitle(data))
    ) {
      ctx.removeNode(first as never);
      found.shift();
    }
    const depths = outlineDepths(found.map((h) => h.depth ?? 1));
    const byOffset = new Map<number, number>();
    found.forEach((h, i) => {
      const offset = h.position?.start.offset;
      if (offset !== undefined) byOffset.set(offset, depths[i] ?? 2);
    });
    data.headingDepths = byOffset;
  },

  heading(node, ctx) {
    const byOffset = (ctx.data as Record<string, unknown>).headingDepths as
      | Map<number, number>
      | undefined;
    const offset = node.position?.start.offset;
    const depth = offset === undefined ? undefined : byOffset?.get(offset);
    if (depth !== undefined && depth !== node.depth) {
      ctx.setProperty(node, "depth", depth as 1 | 2 | 3 | 4 | 5 | 6);
    }
  },
});
