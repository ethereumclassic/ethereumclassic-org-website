import { Mark } from "../../layout/Mark";
import { type BoxProps, cx } from "./cx";

export interface WordmarkProps extends BoxProps {
  name: string;
  hideTextBelow?: "xs" | "sm" | "md";
  href?: string;
}

const hide = { xs: "max-xs:sr-only", sm: "max-sm:sr-only", md: "max-md:sr-only" } as const;

export function Wordmark({
  as: Tag = "span",
  name,
  hideTextBelow,
  className,
  ...rest
}: WordmarkProps) {
  // The lockup is a Latin logo with the mark left of the name in every locale, so the row
  // reverses on right-to-left pages.
  return (
    <Tag
      className={cx(
        "inline-flex flex-none items-center gap-[0.75em] leading-none text-head no-underline rtl:flex-row-reverse",
        className,
      )}
      {...rest}
    >
      <Mark className="h-[1.75em] w-auto text-(--logo)" />
      <span
        className={cx(
          "font-wordmark font-light tracking-wordmark whitespace-nowrap lowercase",
          hideTextBelow && hide[hideTextBelow],
        )}
      >
        {name}
      </span>
    </Tag>
  );
}
