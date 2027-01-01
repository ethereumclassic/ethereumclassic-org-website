// Kept apart from the renderer so page code can name the images without loading Takumi.

export const ogSize = { width: 1200, height: 630 } as const;

export interface OgImage {
  src: string;
  width: number;
  height: number;
  square?: OgImage;
}

export const siteCardPath = "/og/site.png";
export const siteCardImage: OgImage = {
  src: siteCardPath,
  ...ogSize,
  square: { src: "/og/site-square.png", width: 1200, height: 1200 },
};
