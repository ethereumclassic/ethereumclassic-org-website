import type { IconBackground } from "../../../schemas/fields";
import { cx, type Hooks } from "./cx";
import { Square, type SquareSize, squarePx, squareSize } from "./Square";

export interface IconImage {
  src: string;
  width?: number;
  height?: number;
}

export function fitImage(image: IconImage, size: number): { width: number; height: number } {
  const w = image.width ?? size;
  const h = image.height ?? size;
  const scale = size / Math.max(w, h);
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}

const letterSize: Record<SquareSize, string> = {
  glyph: "text-micro",
  xs: "text-kicker",
  sm: "text-meta",
  md: "text-ui",
  lg: "text-h3",
  xl: "text-h2",
  "2xl": "text-h2",
};

export interface IconTileProps extends Hooks {
  image?: IconImage;
  monogram?: string;
  size: SquareSize;
  background?: IconBackground;
  alt?: string;
  className?: string;
}

export function IconTile({
  image,
  monogram,
  size,
  background = "auto",
  alt = "",
  className,
  ...hooks
}: IconTileProps) {
  if (image) {
    if (background === "auto") {
      return (
        <img
          className={cx("shrink-0 rounded-sm object-contain", squareSize[size], className)}
          src={image.src}
          alt={alt}
          {...fitImage(image, squarePx[size])}
          loading="lazy"
          decoding="async"
          {...hooks}
        />
      );
    }
    return (
      <Square
        size={size}
        plate={background}
        className={cx("px-1 py-v-1", className)}
        data-icon-plate={background}
        {...hooks}
      >
        <img
          className="size-full object-contain"
          src={image.src}
          alt={alt}
          {...fitImage(image, squarePx[size] - 8)}
          loading="lazy"
          decoding="async"
        />
      </Square>
    );
  }
  if (!monogram) return null;
  return (
    <Square
      size={size}
      className={cx("bg-ink font-serif font-normal text-accent", letterSize[size], className)}
      data-monogram=""
      aria-hidden="true"
      {...hooks}
    >
      {monogram}
    </Square>
  );
}
