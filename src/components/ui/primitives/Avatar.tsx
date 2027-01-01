import { cx, type Hooks } from "./cx";
import { Square, type SquareSize } from "./Square";

export interface AvatarImage {
  src: string;
  srcset?: string;
  width: number;
  height: number;
}

const letterSize: Record<SquareSize, string> = {
  glyph: "text-micro",
  xs: "text-kicker",
  sm: "text-meta",
  md: "text-ui",
  lg: "text-h3",
  xl: "text-h3",
  "2xl": "text-h3",
};

export interface AvatarProps extends Hooks {
  image?: AvatarImage;
  monogram: string;
  size?: SquareSize;
  className?: string;
}

export const monogramOf = (name: string): string => [...name.trim()][0]?.toUpperCase() ?? "?";

export function Avatar({ image, monogram, size = "sm", className, ...hooks }: AvatarProps) {
  return (
    <Square
      size={size}
      round
      frame="line"
      ground="alt"
      className={className}
      data-avatar={image ? "picture" : "monogram"}
      {...hooks}
    >
      {image ? (
        <img
          src={image.src}
          srcSet={image.srcset}
          sizes={`${image.width}px`}
          width={image.width}
          height={image.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true" className={cx("font-serif", letterSize[size])}>
          {monogram}
        </span>
      )}
    </Square>
  );
}
