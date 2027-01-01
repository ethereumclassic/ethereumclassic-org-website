import { cx, type Hooks } from "./primitives";

export interface ShareBarProps extends Hooks {
  share: number;
  quiet?: boolean;
  track?: boolean;
  className?: string;
}

export function ShareBar({
  share,
  quiet = false,
  track = false,
  className,
  ...hooks
}: ShareBarProps) {
  const part = Math.min(Math.max(share, 0), 1);
  return (
    <span
      className={cx("block h-2", track ? "rounded-xs bg-line" : "grow", className)}
      aria-hidden="true"
    >
      <span
        className={cx("block h-full min-w-1 rounded-xs bg-accent", quiet && "opacity-mark")}
        style={{ width: `${part * 100}%` }}
        {...hooks}
      />
    </span>
  );
}
