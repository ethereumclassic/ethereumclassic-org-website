import type { ReactNode } from "react";
import { Container, type ContainerWidth } from "./Container";
import { type BoxProps, cx } from "./cx";

export type SectionTone = "ink" | "alt" | "none";

const tone: Record<SectionTone, string> = {
  ink: "bg-ink",
  alt: "bg-alt",
  none: "",
};

export interface SectionProps extends BoxProps {
  width?: ContainerWidth;
  tone?: SectionTone;
  rule?: boolean;
  band?: boolean;
  innerClassName?: string;
  children?: ReactNode;
}

export function Section({
  as: Tag = "section",
  width,
  tone: ground = "none",
  rule = false,
  band = false,
  className,
  innerClassName,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      className={cx(tone[ground], rule && "border-t border-line", band && "py-band", className)}
      {...rest}
    >
      {width ? (
        <Container width={width} className={innerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </Tag>
  );
}
