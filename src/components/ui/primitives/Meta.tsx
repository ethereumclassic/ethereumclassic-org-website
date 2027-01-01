import { type BoxProps, cx } from "./cx";

export const commaList = "[&>li+li]:before:content-[',_']";

export interface MetaProps extends BoxProps {
  mono?: boolean;
  plain?: boolean;
  spread?: boolean;
}

export function Meta({
  as: Tag = "div",
  mono = false,
  plain = false,
  spread = false,
  className,
  ...rest
}: MetaProps) {
  return (
    <Tag
      className={cx(
        spread
          ? "flex items-baseline justify-between gap-x-3 gap-v-3 text-meta text-dim"
          : "meta-line",
        mono ? "font-mono" : !plain && "meta-mono",
        className,
      )}
      {...rest}
    />
  );
}
