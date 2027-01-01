export type ScreenSize = { w: number; h: number; name: string };

export const GROUPS: readonly { name: string; sizes: readonly ScreenSize[] }[] = [
  {
    name: "Phones",
    sizes: [
      { w: 360, h: 740, name: "small phone" },
      { w: 390, h: 844, name: "phone" },
      { w: 430, h: 932, name: "large phone" },
      { w: 540, h: 720, name: "narrow" },
      { w: 600, h: 1000, name: "narrow" },
      { w: 700, h: 900, name: "narrow" },
    ],
  },
  {
    name: "Tablets",
    sizes: [
      { w: 768, h: 1024, name: "tablet" },
      { w: 820, h: 1180, name: "tablet" },
      { w: 850, h: 1316, name: "tall tablet" },
      { w: 1022, h: 1316, name: "tall tablet" },
      { w: 1095, h: 1316, name: "tall tablet" },
    ],
  },
  {
    name: "Squares",
    sizes: [
      { w: 1000, h: 1000, name: "square" },
      { w: 1100, h: 950, name: "near square" },
    ],
  },
  {
    name: "On Their Side",
    sizes: [
      { w: 1024, h: 768, name: "tablet on its side" },
      { w: 1180, h: 820, name: "tablet on its side" },
      { w: 667, h: 375, name: "small phone on its side" },
      { w: 740, h: 360, name: "phone on its side" },
      { w: 844, h: 390, name: "phone on its side" },
    ],
  },
  {
    name: "Laptops",
    sizes: [
      { w: 1280, h: 720, name: "small laptop" },
      { w: 1366, h: 768, name: "laptop" },
      { w: 1440, h: 900, name: "laptop" },
      { w: 1512, h: 982, name: "MacBook Pro 14" },
      { w: 1728, h: 1117, name: "MacBook Pro 16" },
    ],
  },
  {
    name: "Desktops",
    sizes: [
      { w: 1920, h: 1080, name: "desktop" },
      { w: 2560, h: 1440, name: "large desktop" },
      { w: 1600, h: 800, name: "wide" },
      { w: 2200, h: 1000, name: "wide" },
      { w: 2560, h: 1080, name: "ultrawide" },
      { w: 3440, h: 1440, name: "ultrawide" },
    ],
  },
];

export const SIZES: readonly ScreenSize[] = GROUPS.flatMap((g) => g.sizes);

export const sizeId = (s: { w: number; h: number }) => `${s.w}x${s.h}`;

export const FIRST_SCREEN = "1440x900";
