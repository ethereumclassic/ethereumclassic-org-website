export interface ScriptFace {
  name: string;
  cssVariable: `--font-${string}`;
  stylesheet: string;
  locales: readonly string[];
  from?: number;
  subsets?: readonly string[];
  sliced?: boolean;
}

// CJK faces also carry Latin punctuation and symbols below U+2E80, which must stay with the Latin
// faces.
const cjk = 0x2e80;

export const scriptFaces = [
  {
    name: "Shippori Mincho",
    cssVariable: "--font-shippori-mincho",
    stylesheet: "@fontsource/shippori-mincho/400.css",
    locales: ["ja"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Zen Kaku Gothic New",
    cssVariable: "--font-zen-kaku-gothic-new",
    stylesheet: "@fontsource/zen-kaku-gothic-new/400.css",
    locales: ["ja"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Serif SC",
    cssVariable: "--font-noto-serif-sc",
    stylesheet: "@fontsource/noto-serif-sc/400.css",
    locales: ["zh"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Sans SC",
    cssVariable: "--font-noto-sans-sc",
    stylesheet: "@fontsource/noto-sans-sc/400.css",
    locales: ["zh"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Serif HK",
    cssVariable: "--font-noto-serif-hk",
    stylesheet: "@fontsource/noto-serif-hk/400.css",
    locales: ["zh-yue"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Sans HK",
    cssVariable: "--font-noto-sans-hk",
    stylesheet: "@fontsource/noto-sans-hk/400.css",
    locales: ["zh-yue"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Serif KR",
    cssVariable: "--font-noto-serif-kr",
    stylesheet: "@fontsource/noto-serif-kr/400.css",
    locales: ["ko"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Noto Sans KR",
    cssVariable: "--font-noto-sans-kr",
    stylesheet: "@fontsource/noto-sans-kr/400.css",
    locales: ["ko"],
    from: cjk,
    sliced: true,
  },
  {
    name: "Frank Ruhl Libre",
    cssVariable: "--font-frank-ruhl-libre",
    stylesheet: "@fontsource-variable/frank-ruhl-libre/wght.css",
    locales: ["he"],
    from: 0x0590,
    subsets: ["hebrew"],
  },
  {
    name: "Heebo",
    cssVariable: "--font-heebo",
    stylesheet: "@fontsource-variable/heebo/wght.css",
    locales: ["he"],
    from: 0x0590,
    subsets: ["hebrew"],
  },
  {
    name: "Noto Naskh Arabic",
    cssVariable: "--font-noto-naskh-arabic",
    stylesheet: "@fontsource-variable/noto-naskh-arabic/wght.css",
    locales: ["ar"],
    from: 0x0600,
    subsets: ["arabic"],
  },
  {
    name: "Noto Sans Arabic",
    cssVariable: "--font-noto-sans-arabic",
    stylesheet: "@fontsource-variable/noto-sans-arabic/wght.css",
    locales: ["ar"],
    from: 0x0600,
    subsets: ["arabic"],
  },
  {
    name: "Noto Serif Devanagari",
    cssVariable: "--font-noto-serif-devanagari",
    stylesheet: "@fontsource-variable/noto-serif-devanagari/wght.css",
    locales: ["hi"],
    from: 0x0900,
    subsets: ["devanagari"],
  },
  {
    name: "Noto Sans Devanagari",
    cssVariable: "--font-noto-sans-devanagari",
    stylesheet: "@fontsource-variable/noto-sans-devanagari/wght.css",
    locales: ["hi"],
    from: 0x0900,
    subsets: ["devanagari"],
  },
  {
    name: "Noto Serif Thai",
    cssVariable: "--font-noto-serif-thai",
    stylesheet: "@fontsource-variable/noto-serif-thai/wght.css",
    locales: ["th"],
    from: 0x0e01,
    subsets: ["thai"],
  },
  {
    name: "Noto Sans Thai",
    cssVariable: "--font-noto-sans-thai",
    stylesheet: "@fontsource-variable/noto-sans-thai/wght.css",
    locales: ["th"],
    from: 0x0e01,
    subsets: ["thai"],
  },
  {
    name: "Lora",
    cssVariable: "--font-lora",
    stylesheet: "@fontsource-variable/lora/wght.css",
    locales: ["ru"],
    subsets: ["cyrillic", "cyrillic-ext"],
  },
  {
    name: "Noto Serif",
    cssVariable: "--font-noto-serif",
    stylesheet: "@fontsource-variable/noto-serif/wght.css",
    locales: ["el", "ru"],
    subsets: ["cyrillic", "cyrillic-ext", "greek", "greek-ext"],
  },
  {
    name: "Noto Sans",
    cssVariable: "--font-noto-sans",
    stylesheet: "@fontsource-variable/noto-sans/wght.css",
    locales: ["el", "ru", "vi"],
    subsets: ["cyrillic", "cyrillic-ext", "greek", "greek-ext", "latin", "latin-ext", "vietnamese"],
  },
] as const satisfies readonly ScriptFace[];

export type ScriptFontVariable = (typeof scriptFaces)[number]["cssVariable"];

export function scriptFontsFor(locale: string, landing: boolean): ScriptFontVariable[] {
  return scriptFaces
    .filter((face: ScriptFace) => face.locales.includes(locale) && (landing || !face.sliced))
    .map((face) => face.cssVariable);
}
