import { type BoxProps, cx } from "./cx";

export type KbdSize = "inherit" | "meta";

const sizeClass: Record<KbdSize, string> = { inherit: "", meta: "text-meta" };

export function kbdClass(size: KbdSize = "inherit"): string {
  return cx("key-cap", sizeClass[size]);
}

export interface KbdProps extends BoxProps {
  size?: KbdSize;
}

export function Kbd({ as: Tag = "kbd", size, className, ...rest }: KbdProps) {
  return <Tag className={cx(kbdClass(size), className)} {...rest} />;
}
