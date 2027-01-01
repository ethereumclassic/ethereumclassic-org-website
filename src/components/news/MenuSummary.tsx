import { CalendarIcon } from "../ui/Icons";
import { TagGlyph } from "../ui/MetaGlyphs";
import { cx, FoldSummary } from "../ui/primitives";

export function MenuSummary({
  menu,
  label,
  chosen = false,
}: {
  menu: "tags" | "years";
  label: string;
  chosen?: boolean;
}) {
  const text = chosen && menu === "years";
  const Icon = menu === "tags" ? TagGlyph : CalendarIcon;
  return (
    <FoldSummary
      size="ui"
      padded
      className="border-b-mark border-transparent align-top whitespace-nowrap max-md:min-w-11 max-md:justify-center"
      label={
        <>
          {!text && (
            <span className={cx("flex h-[1lh] items-center md:hidden", chosen && "text-accent")}>
              <Icon />
            </span>
          )}
          <span className={text ? undefined : "max-md:sr-only"}>{label}</span>
        </>
      }
    />
  );
}
