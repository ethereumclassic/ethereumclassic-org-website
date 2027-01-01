import type { ReactNode } from "react";
import { cx, type Hooks } from "./cx";
import { figureLabel } from "./Kicker";
import { linkQuiet } from "./looks";

export const statCellClass = "flex min-w-0 flex-col gap-stack-lg px-4 py-tile-y sm:px-5";

const figureSize = {
  md: "text-[min(1.375rem,14.4cqi)]/[1.2] max-md:wrap-anywhere md:text-[min(1.75rem,14.4cqi)]/[1.15]",
  lg: "text-figure-lg",
} as const;

export interface StatProps extends Hooks {
  label: string;
  value?: string;
  unit?: string;
  source?: { label: string; href?: string };
  sourceWord?: string;
  size?: "md" | "lg";
  className?: string;
  children?: ReactNode;
}

export function Stat({
  label,
  value,
  unit,
  source,
  sourceWord = "Source",
  size = "md",
  className,
  children,
  ...hooks
}: StatProps) {
  return (
    <div data-stat-tile="" className={cx(statCellClass, "@container", className)} {...hooks}>
      <dt className={figureLabel}>{label}</dt>
      <dd
        data-stat-value=""
        className={cx(
          "m-0 flex flex-wrap items-baseline gap-x-[0.25em] font-mono font-medium text-head tabular-nums",
          figureSize[size],
        )}
      >
        {value ? (
          <span data-stat-number="" className="whitespace-nowrap">
            {/* A number and its Latin unit keep their order on a right-to-left page. */}
            <bdi>{value}</bdi>
          </span>
        ) : null}
        {children}
        {unit ? (
          <span data-stat-unit="" className="text-[0.5em] font-normal text-dim">
            {unit}
          </span>
        ) : null}
      </dd>
      {source ? (
        <dd data-stat-source="" className="m-0 mt-auto text-kicker text-dim">
          {sourceWord}:{" "}
          {source.href ? (
            <a href={source.href} rel="noopener" className={cx(linkQuiet, "arrow-after")}>
              {source.label}
            </a>
          ) : (
            source.label
          )}
        </dd>
      ) : null}
    </div>
  );
}
