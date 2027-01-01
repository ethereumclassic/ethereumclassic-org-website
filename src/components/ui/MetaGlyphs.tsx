import { Glyph } from "./primitives";

export function HistoryGlyph({ className }: { className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-glyph="updated">
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </Glyph>
  );
}

export function PenGlyph({ className }: { className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-glyph="author">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </Glyph>
  );
}

export function TagGlyph({ className }: { className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-glyph="tags">
      <path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z" />
      <circle cx="7.5" cy="7.5" r="1" />
    </Glyph>
  );
}

export function FeedGlyph({ className }: { className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-glyph="feed">
      <path d="M5 11a8 8 0 0 1 8 8" />
      <path d="M5 5a14 14 0 0 1 14 14" />
      <circle cx="6" cy="18" r="1" />
    </Glyph>
  );
}

export function InfoGlyph({ className }: { className?: string }) {
  return (
    <Glyph size="em" weight="inline" className={className} data-glyph="info">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </Glyph>
  );
}
