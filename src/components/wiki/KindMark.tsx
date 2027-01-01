import type { IconBackground } from "../../schemas/fields";
import { KindGlyph } from "../search/KindGlyph";
import { Avatar, type AvatarImage, type IconImage, monogramOf } from "../ui/primitives";
import { EntityIcon } from "./EntityIcon";

export type KindPicture =
  | { logo: IconImage; background?: IconBackground }
  | { avatar: AvatarImage };

export function KindMark({
  kind,
  label,
  title,
  picture,
}: {
  kind: string;
  label?: string;
  title: string;
  picture?: KindPicture;
}) {
  return (
    <span data-kind-mark={kind} className="flex items-center gap-2 text-meta text-dim">
      {label ? (
        <span data-row-label="" data-pagefind-ignore="" className="max-sm:sr-only">
          {label}
        </span>
      ) : null}
      {picture && "logo" in picture ? (
        <EntityIcon image={picture.logo} size="xs" background={picture.background} />
      ) : picture ? (
        <Avatar image={picture.avatar} monogram={monogramOf(title)} size="xs" />
      ) : (
        <KindGlyph type={kind} size="xs" />
      )}
    </span>
  );
}
