import type { ReactNode } from "react";
import { cx, type EntityRowSize, rowText } from "../ui/primitives";
import { cleanExcerpt } from "./search-model";

export const offSite = "arrow-after";

export const metaSmall = "text-meta";

export function HitLabel({ label, children }: { label: "type" | "opinion"; children: ReactNode }) {
  return (
    <small
      data-label={label}
      className={cx(metaSmall, "max-w-[min(28vw,12rem)] text-end text-dim wrap-anywhere")}
    >
      {children}
    </small>
  );
}

export function HitExcerpt({ html, size }: { html: string; size: EntityRowSize }) {
  return (
    <p
      data-excerpt=""
      className={cx("m-0", rowText[size].summary, excerptClamp[size])}
      dir="auto"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: cleanExcerpt leaves only escaped text and <mark>.
      dangerouslySetInnerHTML={{ __html: cleanExcerpt(html) }}
    />
  );
}

export const excerptClamp: Record<EntityRowSize, string> = {
  comfortable: "line-clamp-2",
  dense: "line-clamp-1",
};
