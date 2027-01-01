import { type BoxProps, cx } from "./cx";
import { frame, insetEdge } from "./looks";

export const panelVariants = ["box", "popover"] as const;
export type PanelVariant = (typeof panelVariants)[number];

export type PanelTone = "deep" | "alt" | "ink" | "inset";
export type PanelPadding = "none" | "sm" | "md" | "lg" | "figure";
export type PanelText = "inherit" | "small";

const tone: Record<PanelTone, string> = {
  deep: "bg-deep",
  alt: "bg-alt",
  ink: "bg-ink",
  inset: "bg-inset",
};
const padding: Record<PanelPadding, string> = {
  none: "p-0",
  sm: "px-2 py-v-2",
  md: "px-4 py-v-4",
  lg: "px-6 py-v-6",
  figure: "px-2 py-v-4 md:px-6 md:py-v-6",
};
const popover = "bg-alt shadow-popover";
const text: Record<PanelText, string> = { inherit: "", small: "text-small text-copy" };

export interface PanelProps extends Omit<BoxProps, "popover"> {
  variant?: PanelVariant;
  tone?: PanelTone;
  padding?: PanelPadding;
  border?: boolean;
  joinedBelow?: boolean;
  text?: PanelText;
  /** The HTML popover attribute, for a panel the browser opens and dismisses itself. */
  native?: "auto" | "manual";
}

export function Panel({
  as: Tag = "div",
  variant = "box",
  tone: ground = "deep",
  padding: pad = "md",
  border = true,
  joinedBelow = false,
  text: type = "inherit",
  native,
  className,
  ...rest
}: PanelProps) {
  const isPopover = variant === "popover";
  return (
    <Tag
      className={cx(
        isPopover ? popover : tone[ground],
        padding[pad],
        border ? (!isPopover && ground === "inset" ? insetEdge : frame) : "rounded-md",
        joinedBelow && "rounded-b-none",
        text[type],
        className,
      )}
      popover={native}
      {...rest}
    />
  );
}
