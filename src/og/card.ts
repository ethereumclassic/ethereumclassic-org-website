import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Renderer } from "@takumi-rs/core";
import { container, image, type Node, text } from "@takumi-rs/helpers";
import { neoSolidPaths, neoViewBox } from "../brand/neo-logo";
import { themeColors } from "../layouts/head";
import type { OgImage } from "./paths";

/** Must match --dark-green in tokens.css. */
const green = "oklch(85.8% 0.092 165)";
const size = 84;

const fontFile = join(
  process.cwd(),
  "node_modules/@fontsource/poppins/files/poppins-latin-300-normal.woff2",
);

const [, , markWidth = 1, markHeight = 1] = neoViewBox.split(" ").map(Number);
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${neoViewBox}" fill="${green}">${neoSolidPaths
  .map((d) => `<path d="${d}"/>`)
  .join("")}</svg>`;

export function siteCard(siteName: string, square = false): Node {
  const height = size * (square ? 3.2 : 1.75);
  return container({
    style: {
      display: "flex",
      flexDirection: square ? "column" : "row",
      alignItems: "center",
      justifyContent: "center",
      gap: size * (square ? 1.4 : 0.75),
      width: "100%",
      height: "100%",
      backgroundColor: themeColors.dark,
    },
    children: [
      image({ src: mark, style: { width: (height * markWidth) / markHeight, height } }),
      text(siteName.toLowerCase(), {
        fontFamily: "Poppins",
        fontWeight: 300,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "0.1em",
        // The tracking after the last letter would push the name off centre.
        marginRight: "-0.1em",
        whiteSpace: "nowrap",
        color: "#ffffff",
      }),
    ],
  });
}

export async function renderSiteCard(
  siteName: string,
  card: OgImage,
): Promise<Uint8Array<ArrayBuffer>> {
  const renderer = new Renderer();
  await renderer.registerFont({ name: "Poppins", weight: 300, data: await readFile(fontFile) });
  const { width, height } = card;
  const node = siteCard(siteName, width === height);
  return new Uint8Array(await renderer.render(node, { width, height, format: "png" }));
}
