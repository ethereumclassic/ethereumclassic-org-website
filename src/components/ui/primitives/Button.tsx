import type { ElementType } from "react";
import { type BoxProps, cx } from "./cx";
import { focusRing } from "./focus";
import { disabledLook, glass as glassGround, linkNav, linkQuiet, linkTitle } from "./looks";

export const buttonVariants = ["default", "primary", "text", "quiet", "nav"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

export const buttonSizes = ["sm", "md"] as const;
export type ButtonSize = (typeof buttonSizes)[number];

export type ButtonSizing = ButtonSize | { base: ButtonSize; md: ButtonSize };

const variantClass: Record<ButtonVariant, string> = {
  default: "rounded-md border border-line font-medium text-head hover:border-accent",
  primary:
    "rounded-md border border-accent bg-accent font-medium text-on-accent hover:bg-accent-hover",
  text: cx("border-0 p-0 font-medium", linkTitle),
  quiet: cx("border-0 p-0", linkQuiet),
  nav: cx("border-0 p-0", linkNav),
};

const boxed: Record<ButtonVariant, boolean> = {
  default: true,
  primary: true,
  text: false,
  quiet: false,
  nav: false,
};

const boxSize = {
  base: {
    sm: "h-control-sm px-2.5 py-0 text-meta whitespace-nowrap",
    md: "h-control-md px-3.5 py-0 text-ui whitespace-nowrap",
  },
  md: {
    sm: "md:h-control-sm md:px-2.5 md:text-meta",
    md: "md:h-control-md md:px-3.5 md:text-ui",
  },
} as const satisfies Record<"base" | "md", Record<ButtonSize, string>>;

const typeSize = {
  base: { sm: "text-meta", md: "text-ui" },
  md: { sm: "md:text-meta", md: "md:text-ui" },
} as const satisfies Record<"base" | "md", Record<ButtonSize, string>>;

const base = cx(
  "inline-flex cursor-pointer items-center justify-center gap-2 no-underline transition-colors",
  focusRing,
  disabledLook,
);

export function buttonClass(
  variant: ButtonVariant = "default",
  size: ButtonSizing = "md",
  glass = false,
): string {
  const sizes = boxed[variant] ? boxSize : typeSize;
  const { base: below, md } = typeof size === "string" ? { base: size, md: undefined } : size;
  return cx(
    base,
    variantClass[variant],
    sizes.base[below],
    md && sizes.md[md],
    glass && variant !== "primary" && glassGround,
  );
}

export interface ButtonProps extends BoxProps {
  as?: Extract<ElementType, "button" | "a">;
  variant?: ButtonVariant;
  size?: ButtonSizing;
  glass?: boolean;
  href?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  as: Tag = "button",
  variant = "default",
  size = "md",
  glass = false,
  type,
  className,
  ...rest
}: ButtonProps) {
  return (
    <Tag
      type={Tag === "button" ? (type ?? "button") : undefined}
      className={cx(buttonClass(variant, size, glass), className)}
      {...rest}
    />
  );
}
