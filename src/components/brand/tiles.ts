import { buttonClass, cx, tileClass } from "../ui/primitives";

export function tilesClass(one = false): string {
  return cx(
    "grid overflow-hidden",
    tileClass({ link: false }),
    one ? "grid-cols-1" : "grid-cols-2",
  );
}

export function logoTileClass(ground: "light" | "dark", one = false): string {
  return cx(
    "relative min-w-0 overflow-hidden",
    one ? "aspect-2/1" : "aspect-square",
    ground === "light" ? "bg-plate-light" : "bg-black",
  );
}

export const tileLogo =
  "absolute inset-[16%] m-0 block h-[68%] w-[68%] max-w-none object-contain [&>svg]:block [&>svg]:size-full";

export const downloadLink = buttonClass("default", "sm");
