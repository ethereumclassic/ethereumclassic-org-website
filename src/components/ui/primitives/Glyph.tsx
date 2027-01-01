import type { ReactNode, SVGAttributes } from "react";
import { cx, type Hooks } from "./cx";
import { type SquareSize, squareSize } from "./Square";

const weightWidth = { tool: 1.6, inline: 2, art: 1.4 } as const;

export const glyphWeights = [
  "tool",
  "inline",
  "art",
] as const satisfies readonly (keyof typeof weightWidth)[];
export type GlyphWeight = keyof typeof weightWidth;

export type GlyphSize = SquareSize | "em";

export interface GlyphProps extends Hooks, Omit<SVGAttributes<SVGSVGElement>, "children"> {
  size?: GlyphSize;
  weight?: GlyphWeight;
  children?: ReactNode;
}

export function Glyph({
  size = "glyph",
  weight = "tool",
  className,
  children,
  ...rest
}: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weightWidth[weight]}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cx(size === "em" ? "icon-em" : cx("shrink-0", squareSize[size]), className)}
      {...rest}
    >
      {children}
    </svg>
  );
}
