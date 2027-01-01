import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "./Icons";
import { cx, focusRing, type Hooks, linkTitle } from "./primitives";

export type MoreLinkSize = "sm" | "md";

const sizeClass: Record<MoreLinkSize, string> = { sm: "text-meta", md: "text-ui" };

export function moreLinkClass(size: MoreLinkSize = "md"): string {
  return cx(
    "group/more inline-flex items-center gap-1.5 font-medium",
    linkTitle,
    focusRing,
    sizeClass[size],
  );
}

export const moreArrowClass =
  "text-dim transition group-hover/more:text-accent motion-safe:group-hover/more:translate-x-0.5 motion-safe:rtl:group-hover/more:-translate-x-0.5";

export interface MoreLinkProps
  extends Hooks,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> {
  href: string;
  size?: MoreLinkSize;
  className?: string;
  children?: ReactNode;
}

export function MoreLink({ size = "md", className, children, ...rest }: MoreLinkProps) {
  return (
    <a className={cx(moreLinkClass(size), className)} {...rest}>
      {children}
      <ArrowRightIcon className={moreArrowClass} />
    </a>
  );
}
