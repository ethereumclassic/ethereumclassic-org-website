import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import placeholderSvg from "../../assets/landing/statue/placeholder.svg?raw";

export { placeholderSvg };

export type Theme = "dark" | "light";
export type Shape = "wide" | "tall";
export type Still = { src: string; srcset: string; width: number; height: number };
export type ThemedStill = Record<Theme, Still>;
export type StopStills = Record<Shape, ThemedStill>;

const files = import.meta.glob<{ default: ImageMetadata }>("../../assets/landing/statue/*.webp", {
  eager: true,
});

function asset(name: string): ImageMetadata {
  const found = files[`../../assets/landing/statue/${name}.webp`];
  if (!found)
    throw new Error(`missing src/assets/landing/statue/${name}.webp, run pnpm landing:placeholder`);
  return found.default;
}

async function still(name: string): Promise<Still> {
  const image = asset(name);
  const widths = [Math.round(image.width / 2), image.width];
  const sized = await Promise.all(
    widths.map((width) => getImage({ src: image, width, format: "webp", quality: 76 })),
  );
  return {
    src: sized[1]?.src ?? image.src,
    srcset: sized.map((out, i) => `${out.src} ${widths[i]}w`).join(", "),
    width: image.width,
    height: image.height,
  };
}

async function themed(name: string): Promise<ThemedStill> {
  const [dark, light] = await Promise.all([still(`${name}-dark`), still(`${name}-light`)]);
  return { dark, light };
}

export async function statueStills(
  stops: number,
): Promise<{ hero: ThemedStill; stops: StopStills[] }> {
  const hero = await themed("hero");
  const later = await Promise.all(
    Array.from({ length: stops }, async (_, i) => {
      const [wide, tall] = await Promise.all([
        themed(`stop${i + 1}-wide`),
        themed(`stop${i + 1}-tall`),
      ]);
      return { wide, tall };
    }),
  );
  return { hero, stops: later };
}
