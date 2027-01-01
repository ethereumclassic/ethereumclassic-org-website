import { type BoxProps, cx } from "./cx";

export type ContainerWidth = "measure" | "essay" | "panel" | "page" | "standard" | "ultra" | "full";

const containerWidth: Record<ContainerWidth, string> = {
  measure: "max-w-measure",
  essay: "max-w-essay",
  panel: "max-w-panel",
  page: "max-w-page",
  standard: "max-w-standard",
  ultra: "max-w-ultra",
  full: "max-w-none",
};

export interface ContainerProps extends BoxProps {
  width?: ContainerWidth;
  gutter?: boolean;
}

// Class string for .astro layouts. A React <Container> there would wrap Astro's slots in an
// extra element and break the page grid's child selectors.
export function containerClass(width: ContainerWidth = "page", gutter = true) {
  return cx("mx-auto w-full", containerWidth[width], gutter && "px-gutter");
}

export function Container({
  as: Tag = "div",
  width = "page",
  gutter = true,
  className,
  ...rest
}: ContainerProps) {
  return <Tag className={cx(containerClass(width, gutter), className)} {...rest} />;
}
