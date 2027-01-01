import type { ReactNode } from "react";
import { cx, type Hooks } from "./cx";

export type HeadingLook = "h1" | "essay" | "h2" | "h3" | "display" | "display-sm";

export const headingLook: Record<HeadingLook, string> = {
  h1: "font-serif font-normal text-h1 tracking-h1 text-title",
  essay: "font-serif font-normal text-h1-essay tracking-h1 text-title",
  h2: "font-serif font-normal text-h2 tracking-tight text-head",
  h3: "font-serif font-medium text-h3 text-head",
  display: "font-serif font-normal text-display tracking-display text-head",
  "display-sm": "font-serif font-normal text-display-sm tracking-display text-head",
};

const lookOfLevel = { 1: "h1", 2: "h2", 3: "h3", 4: "h3", 5: "h3", 6: "h3" } as const;

export interface HeadingProps extends Hooks {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  look?: HeadingLook;
  id?: string;
  className?: string;
  children?: ReactNode;
}

export function Heading({ level, look, className, ...rest }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cx("text-balance", headingLook[look ?? lookOfLevel[level]], className)}
      {...rest}
    />
  );
}
