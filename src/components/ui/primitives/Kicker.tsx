import { type BoxProps, cx } from "./cx";

export interface KickerLook {
  tone?: "accent" | "dim";
  mono?: boolean;
  size?: "kicker" | "micro";
}

export interface KickerProps extends BoxProps, KickerLook {}

export function kickerClass({
  tone = "accent",
  mono = false,
  size = "kicker",
}: KickerLook = {}): string {
  return cx(
    "font-medium uppercase",
    size === "kicker" ? "text-kicker" : "text-micro",
    mono ? "font-mono tracking-mono" : "font-sans tracking-kicker",
    tone === "accent" ? "text-accent" : "text-dim",
  );
}

export function Kicker({ as: Tag = "p", tone, mono, size, className, ...rest }: KickerProps) {
  return <Tag className={cx(kickerClass({ tone, mono, size }), className)} {...rest} />;
}

export const figureLabel = kickerClass({ tone: "dim", size: "micro" });
