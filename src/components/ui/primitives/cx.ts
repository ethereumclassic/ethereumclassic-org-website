// cx() does not merge classes and order is not precedence, so callers pass layout classes only.

import type { ElementType, HTMLAttributes } from "react";

export type ClassValue = string | false | null | undefined | 0;

export function cx(...parts: ClassValue[]): string {
  return parts.filter(Boolean).join(" ");
}

export type Hooks = { [hook: `data-${string}`]: string | boolean | undefined };

export type BoxProps = HTMLAttributes<HTMLElement> & Hooks & { as?: ElementType };
