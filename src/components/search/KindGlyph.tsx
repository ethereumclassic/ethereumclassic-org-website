import type { ReactNode } from "react";
import type { KindIconName } from "../../layouts/tree-icons";
import { cx, Glyph, rowLeadHover, Square, type SquareSize } from "../ui/primitives";

const file = "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z";

const pen = (
  <>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </>
);

const glyphs: Record<KindIconName | "page", ReactNode> = {
  project: (
    <>
      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z" />
      <path d="m4 7.5 8 4.5 8-4.5" />
      <path d="M12 12v9" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  org: (
    <>
      <path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
      <path d="M16 9h2a2 2 0 0 1 2 2v10" />
      <path d="M3 21h18" />
      <path d="M9 7h3M9 11h3M9 15h3" />
    </>
  ),
  fork: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="5" r="2" />
      <circle cx="12" cy="19" r="2" />
      <path d="M6 7v1a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V7" />
      <path d="M12 12v5" />
    </>
  ),
  ecip: (
    <>
      <path d={file} />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </>
  ),
  concept: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z" />
    </>
  ),
  guide: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5Z" />
    </>
  ),
  faq: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3" />
      <path d="M12 17h.01" />
    </>
  ),
  event: (
    <>
      <rect x="3" y="5" width="18" height="16" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m11 6.8-5 9.4M13 6.8l5 9.4M7 18h10" />
    </>
  ),
  hub: (
    <>
      <rect x="4" y="4" width="6" height="6" />
      <rect x="14" y="4" width="6" height="6" />
      <rect x="4" y="14" width="6" height="6" />
      <rect x="14" y="14" width="6" height="6" />
    </>
  ),
  disambiguation: (
    <>
      <path d="M12 3v18" />
      <path d="M5 5h11l3 2.5-3 2.5H5Z" />
      <path d="M19 13H8l-3 2.5L8 18h11Z" />
    </>
  ),
  essay: pen,
  post: pen,
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" />
      <path d="m10 9 5 3-5 3Z" />
    </>
  ),
  news: (
    <>
      <path d="M4 5h12v14H6a2 2 0 0 1-2-2Z" />
      <path d="M16 9h4v8a2 2 0 0 1-2 2h-2" />
      <path d="M8 9h4M8 13h4" />
    </>
  ),
  resource: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  page: (
    <>
      <path d={file} />
      <path d="M14 3v5h5" />
    </>
  ),
};
const glyphOf = (type: string) => glyphs[type as KindIconName] ?? glyphs.page;

const glyphStep: Partial<Record<SquareSize, SquareSize>> = { lg: "xs", xl: "xs", "2xl": "md" };

export function KindGlyph({
  type,
  size,
  className,
}: {
  type: string;
  size: SquareSize;
  className?: string;
}) {
  return (
    <Square
      size={size}
      data-kind-glyph={type}
      aria-hidden="true"
      frame="line"
      className={cx(rowLeadHover, className)}
    >
      <Glyph size={glyphStep[size] ?? "glyph"} weight="tool">
        {glyphOf(type)}
      </Glyph>
    </Square>
  );
}

export function KindIcon({ type, className }: { type: string; className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-kind-icon={type}>
      {glyphOf(type)}
    </Glyph>
  );
}
