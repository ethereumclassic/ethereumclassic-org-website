// neo-logo-* files are copied from the graphics repo, ethereum-classic-logo-* from the 2026 Media
// Kit pack. Replace under the same names. etc-mark-* and mono files stay only for old links.

import { oklchToHex } from "./colour";
import { defaultInk, type NeoMode, neoModes } from "./neo-logo";

export type FileKind =
  | "svgGreen"
  | "svgCurrent"
  | "svgBlack"
  | "svgWhite"
  | "pngBlack"
  | "pngWhite"
  | "svgFull"
  | "pngFull";

export interface Download {
  kind: FileKind;
  href: string;
}

const set = (base: string): Download[] => [
  { kind: "svgCurrent", href: `/brand/${base}.svg` },
  { kind: "svgBlack", href: `/brand/${base}-black.svg` },
  { kind: "svgWhite", href: `/brand/${base}-white.svg` },
  { kind: "pngBlack", href: `/brand/${base}-black-2k.png` },
  { kind: "pngWhite", href: `/brand/${base}-white-2k.png` },
];

const lalFull = "/brand/ethereum-classic-logo-full-colour.svg";

export const logos: readonly {
  id: "neoLogo" | "lalLogo";
  base: string;
  tiles: Record<"light" | "dark", string>;
  downloads: readonly Download[];
}[] = [
  {
    id: "neoLogo",
    base: "neo-logo",
    tiles: { light: "/brand/neo-logo-solid.svg", dark: "/brand/neo-logo-white.svg" },
    downloads: [{ kind: "svgGreen", href: "/brand/neo-logo-solid.svg" }, ...set("neo-logo")],
  },
  {
    id: "lalLogo",
    base: "lal-logo",
    tiles: { light: lalFull, dark: lalFull },
    downloads: [
      { kind: "svgFull", href: lalFull },
      { kind: "pngFull", href: "/brand/ethereum-classic-logo-full-colour-2000.png" },
    ],
  },
];

export const lalPullRequest = "https://github.com/ethereumclassic/Media_Kit/pull/19";

export const firstLogo = "/brand/etc-network-logo-2016.svg";

export const mediaKit = {
  repo: "https://github.com/ethereumclassic/Media_Kit",
  folders: [
    {
      id: "logoNetwork",
      href: "https://github.com/ethereumclassic/Media_Kit/tree/master/Icon_ETC_Network",
    },
    { id: "logoEtc", href: "https://github.com/ethereumclassic/Media_Kit/tree/master/Logo_ETC" },
    {
      id: "logoWebsite",
      href: "https://github.com/ethereumclassic/Media_Kit/tree/master/Logo_ETC_Website",
    },
    {
      id: "logoMatte",
      href: "https://github.com/ethereumclassic/Media_Kit/tree/master/Logo_ETC_Matte",
    },
    {
      id: "guide",
      href: "https://github.com/ethereumclassic/Media_Kit/blob/master/Brand_Guidelines/2025_etc_logo_brand_guide.pdf",
    },
  ],
} as const;

const firstSite = "https://github.com/ethereumclassic/ethereumclassic.github.io-v1/commit";
const august2016 = "19e45d14b9aeb3bae78528627e2bbc1b94f1cc6a";
const designSheet = `${mediaKit.repo}/blob/${august2016}/Classic_Logo_Solid/etc.svg`;

export const historySources: Readonly<Record<string, string>> = {
  firstLogo: `${firstSite}/968f04826ff7a273d5276db45d05833a2996141f`,
  mediaKit: mediaKit.repo,
  flatHeader: `${firstSite}/7de97146e685af37e846009a6f8f7464d45fd066`,
  flatCredit: `${firstSite}/b903161346990693b4983f35a37d703a7cc98855`,
  designSheet,
  flatIcons:
    "https://github.com/ethereumclassic/ethereumclassic.github.io/blob/26eee8194bcf4c4f4c766f1927197bdfe7540590/src/utils/icons.js",
  gemAlone: `${mediaKit.repo}/commit/${august2016}`,
  lalReadme:
    "https://github.com/brolal/Media_Kit/blob/db8d55a475179b297028dd76079e200824751da7/2026-ethereum-classic-logo/README.md",
};

export const historySections = [
  {
    logo: "neoLogo",
    id: "history-neo-logo",
    picture: { src: "/brand/ethereum_classic_matte_logotype.svg", width: 842, height: 595 },
    blocks: ["origin", "picture", "quote", "kept", "redrawn"],
  },
  {
    logo: "lalLogo",
    id: "history-lal-logo",
    picture: { src: "/brand/text_etc_logo_green_bg_white.png", width: 512, height: 512 },
    blocks: ["origin", "picture", "rebuilt"],
  },
] as const;

export const designNote = {
  text: "ethereum classic logotype. simplified for easy recognition and legibility. works regardless of size/colour. maintains original tyography ruleset.",
  cite: designSheet,
};

export const neoVariants = neoModes.map((mode: NeoMode) => ({
  mode,
  href: `/brand/neo-logo-${mode}.svg`,
}));

const goldDark = oklchToHex(80, 0.14, 85);
const goldLight = oklchToHex(62, 0.13, 80);

/**
 * Hex values mirror the tokens in src/styles/tokens.css, so a token that changes there changes
 * here.
 */
export const colours = [
  { id: "ink", dark: "#0d1210", light: "#f7f9f8" },
  { id: "deep", dark: "#161d1a", light: "#e4eae6" },
  { id: "accent", dark: "#95e4c2", light: "#097649" },
  { id: "head", dark: "#ffffff", light: "#010201" },
  { id: "mediaKit", dark: defaultInk, light: defaultInk },
  { id: "purple", dark: "#a48af0", light: "#5b3fc4" },
  { id: "gold", dark: goldDark, light: goldLight },
  { id: "fault", dark: "#ff6b4a", light: "#8c3b29" },
] as const;

export const swatches = [
  { id: "mediaKit", hex: defaultInk },
  { id: "accentDark", hex: "#95e4c2" },
  { id: "accentLight", hex: "#097649" },
  { id: "ink", hex: "#0d1210" },
  { id: "paper", hex: "#f7f9f8" },
  { id: "white", hex: "#ffffff" },
  { id: "gold", hex: goldDark },
  { id: "purple", hex: "#a48af0" },
] as const;

export const typefaces = [
  {
    id: "display",
    family: "Newsreader",
    specimen: "Programmable digital gold",
    cssVariable: "--font-newsreader",
    licence: "https://github.com/google/fonts/blob/main/ofl/newsreader/OFL.txt",
  },
  {
    id: "text",
    family: "Red Hat Text",
    specimen: "Programmable digital gold",
    cssVariable: "--font-red-hat-text",
    licence: "https://github.com/RedHatOfficial/RedHatFont/blob/master/OFL.txt",
  },
  {
    id: "wordmark",
    family: "Poppins",
    specimen: "Ethereum Classic",
    cssVariable: "--font-poppins",
    licence: "https://github.com/itfoundry/Poppins/blob/master/OFL.txt",
  },
  {
    id: "figures",
    family: "JetBrains Mono",
    specimen: "Block 22,500,000",
    cssVariable: "--font-jetbrains-mono",
    licence: "https://github.com/JetBrains/JetBrainsMono/blob/master/OFL.txt",
  },
] as const;
