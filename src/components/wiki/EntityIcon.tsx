import type { IconBackground } from "../../schemas/fields";
import { fitImage, type IconImage, IconTile, plateClass, type SquareSize } from "../ui/primitives";

export function EntityIcon({
  image,
  size,
  alt = "",
  background = "auto",
  className,
}: {
  image: IconImage;
  size: SquareSize | number;
  alt?: string;
  background?: IconBackground;
  className?: string;
}) {
  if (typeof size === "string") {
    return (
      <IconTile image={image} size={size} alt={alt} background={background} className={className} />
    );
  }
  const img = <img src={image.src} alt={alt} {...fitImage(image, size)} loading="lazy" />;
  if (background === "auto") return img;
  return (
    <span
      data-icon-plate={background}
      className={`inline-block rounded-sm px-1 py-v-1 leading-none ${plateClass[background]}`}
    >
      {img}
    </span>
  );
}
