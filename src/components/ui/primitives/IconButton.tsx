import type { ElementType } from "react";
import { type BoxProps, cx } from "./cx";
import { glass as glassGround, linkNav } from "./looks";

export const iconButtonVariants = ["ghost", "primary", "bare"] as const;
export type IconButtonVariant = (typeof iconButtonVariants)[number];

export const iconButtonSizes = ["sm", "md", "wide", "field"] as const;
export type IconButtonSize = (typeof iconButtonSizes)[number];

const iconButtonVariant: Record<IconButtonVariant, string> = {
  ghost: "border-line text-head hover:border-accent",
  primary: "border-accent bg-accent text-on-accent hover:bg-accent-hover",
  bare: cx("border-transparent", linkNav),
};

const iconButtonSize: Record<IconButtonSize, string> = {
  sm: "size-control-sm rounded-md p-0",
  md: "size-control-md rounded-md p-0",
  wide: "grid-flow-col gap-x-1.5 gap-v-1.5 rounded-md px-2 h-control-md min-w-control-md",
  field: "rounded-inset self-stretch px-4",
};

export interface IconButtonProps extends BoxProps {
  as?: Extract<ElementType, "button" | "a" | "summary">;
  size?: IconButtonSize;
  variant?: IconButtonVariant;
  glass?: boolean;
  label: string;
  href?: string;
  rel?: string;
  type?: string;
  disabled?: boolean;
}

export function IconButton({
  as: Tag = "button",
  size = "md",
  variant = "ghost",
  glass = false,
  label,
  type,
  className,
  ...rest
}: IconButtonProps) {
  return (
    <Tag
      aria-label={label}
      type={(Tag === "button" ? (type ?? "button") : type) as "button" | undefined}
      className={cx(
        "icon-button",
        iconButtonSize[size],
        iconButtonVariant[variant],
        glass && variant !== "primary" && glassGround,
        className,
      )}
      {...rest}
    />
  );
}
