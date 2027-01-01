// The collection gives image metadata but an imported SVG is a component carrying the same fields,
// so both read back as one IconImage.

import type { IconImage } from "../ui/primitives";

export function imageOf(value: unknown): IconImage | undefined {
  if ((typeof value !== "object" && typeof value !== "function") || value === null) return;
  const src = (value as { src?: unknown }).src;
  if (typeof src !== "string") return;
  const { width, height } = value as { width?: unknown; height?: unknown };
  return {
    src,
    ...(typeof width === "number" ? { width } : {}),
    ...(typeof height === "number" ? { height } : {}),
  };
}
