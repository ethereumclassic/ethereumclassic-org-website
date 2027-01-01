import { Glyph, type GlyphSize } from "../ui/primitives";

export function SearchIcon({ className, size }: { className?: string; size?: GlyphSize }) {
  return (
    <Glyph data-search-icon="" size={size} className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
    </Glyph>
  );
}
