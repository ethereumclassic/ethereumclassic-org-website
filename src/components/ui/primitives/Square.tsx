import { type BoxProps, cx } from "./cx";

export type SquareSize = "glyph" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export const squareSize: Record<SquareSize, string> = {
  glyph: "size-sq-glyph",
  xs: "size-sq-xs",
  sm: "size-sq-sm",
  md: "size-sq-md",
  lg: "size-sq-lg",
  xl: "size-sq-xl",
  "2xl": "size-sq-2xl",
};

export const squarePx: Record<SquareSize, number> = {
  glyph: 18,
  xs: 24,
  sm: 28,
  md: 36,
  lg: 40,
  xl: 48,
  "2xl": 56,
};

export type Plate = "light" | "dark";

export const plateClass: Record<Plate, string> = {
  light: "bg-plate-light",
  dark: "bg-plate-dark",
};

export const squareFrames = ["line", "accent"] as const;
export type SquareFrame = (typeof squareFrames)[number];

const frameClass: Record<SquareFrame, string> = {
  line: "border border-line text-dim",
  accent: "border border-accent-line text-accent",
};

export interface SquareProps extends BoxProps {
  size?: SquareSize;
  round?: boolean;
  plate?: Plate;
  frame?: SquareFrame;
  ground?: "alt";
}

export function Square({
  as: Tag = "span",
  size = "md",
  round = false,
  plate,
  frame,
  ground,
  className,
  ...rest
}: SquareProps) {
  return (
    <Tag
      className={cx(
        "inline-grid shrink-0 place-items-center overflow-hidden",
        squareSize[size],
        round ? "rounded-full" : "rounded-sm",
        plate && plateClass[plate],
        frame && frameClass[frame],
        ground === "alt" && "bg-alt",
        className,
      )}
      {...rest}
    />
  );
}
