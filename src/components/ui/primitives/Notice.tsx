import type { ReactNode } from "react";
import { cx, type Hooks } from "./cx";

export type NoticeVariant = "note" | "info" | "caution";

const ruleClass: Record<NoticeVariant, string> = {
  note: "border-accent",
  info: "border-info",
  caution: "border-amber",
};
export type NoticeSpacing = "below" | "none";

const spacingClass: Record<NoticeSpacing, string> = { below: "mb-v-6", none: "" };

export interface NoticeProps extends Hooks {
  variant?: NoticeVariant;
  lead?: string;
  spacing?: NoticeSpacing;
  className?: string;
  children?: ReactNode;
}

export function Notice({
  variant = "note",
  lead,
  spacing = "below",
  className,
  children,
  ...hooks
}: NoticeProps) {
  return (
    <div
      data-notice={variant}
      role="note"
      data-pagefind-ignore=""
      className={cx(
        "rounded-e-sm border-s-strong bg-deep px-4.5 py-tile-y-sm text-ui/[1.55] text-copy",
        "forced-colors:border-s-[CanvasText] [&>p:last-child]:mb-0",
        ruleClass[variant],
        spacingClass[spacing],
        className,
      )}
      {...hooks}
    >
      {lead ? (
        <strong data-notice-lead="" className="font-semibold text-head">
          {lead}
        </strong>
      ) : null}
      {lead && children ? " " : null}
      {children}
    </div>
  );
}
