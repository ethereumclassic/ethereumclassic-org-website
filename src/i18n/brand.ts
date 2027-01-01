// Keys follow the ids in src/brand/data.ts.

import { brand as ar } from "./brand-ar";
import { brand as de } from "./brand-de";
import { brand as el } from "./brand-el";
import { brand as es } from "./brand-es";
import { brand as fr } from "./brand-fr";
import { brand as he } from "./brand-he";
import { brand as hi } from "./brand-hi";
import { brand as hr } from "./brand-hr";
import { brand as it } from "./brand-it";
import { brand as ja } from "./brand-ja";
import { brand as ko } from "./brand-ko";
import { brand as ms } from "./brand-ms";
import { brand as nl } from "./brand-nl";
import { brand as ru } from "./brand-ru";
import { brand as th } from "./brand-th";
import { brand as zh } from "./brand-zh";
import { type DeepPartial, localized } from "./merge";

const en = {
  title: "Brand and Press Kit",
  description:
    "The Ethereum Classic logos, colours and typefaces, with files to download and the rules for using them.",
  lede: "Logos, colours and fonts for Ethereum Classic. Everything here is free to download and use.",
  logos: {
    heading: "The Logos",
    onLight: "On light",
    onDark: "On dark",
    neoLogo: {
      name: "Neo Logo",
      credit: "Originally the 2016 solid mark by b3n, recreated 2026 by Istora",
      text: "The Neo Logo goes back to b3n, who drew it in 2016 for the first ethereumclassic.org, where it stayed in the header for ten years. Istora redrew it in 2026 with cleaner proportions. It is flat and takes any colour, so it works on light and dark backgrounds and at small sizes. This site uses it in the header, the footer and its icons.",
    },
    lalLogo: {
      name: "Lal Logo",
      credit: "Originally the 2016 faceted gem, recreated 2026 by lal",
      text: "The Lal Logo is the faceted green gem you see on exchanges and price sites. lal rebuilt it as a clean vector in 2026, working from the logo images Ethereum Classic already publishes. It comes in one version, in full colour, for places where the classic green gem is wanted, such as stickers, coins and merchandise. It is proposed for the Media Kit in {pr}.",
      pr: "pull request 19",
      licence:
        "Vector rebuilt from the Ethereum Classic logo (Ethereum Classic Media Kit, CC BY 4.0), modified and rebuilt by lal's studio team (brolal).",
    },
  },
  downloads: {
    label: "Downloads",
    svgGreen: "SVG, Media Kit green",
    svgCurrent: "SVG, current colour",
    svgBlack: "SVG, black",
    svgWhite: "SVG, white",
    pngBlack: "PNG, black, 2048 px",
    pngWhite: "PNG, white, 2048 px",
    svgFull: "SVG, full colour",
    pngFull: "PNG, full colour, 2000 px",
    svg: "SVG",
  },
  /** A [text](id) links to the source with that id in historySources in data.ts. */
  history: {
    heading: "History",
    intro:
      "Ethereum Classic's first logo was a green gem inside a web of dots and lines. It was on ethereumclassic.org by 2016-07-19, the day before the fork ([commit 968f048](firstLogo)). A few weeks later the gem was drawn on its own, once with facets and once as a flat shape. The Lal Logo comes from the first of those drawings and the Neo Logo from the second. The old files are all still in the [Ethereum Classic Media Kit](mediaKit).",
    firstLogo: {
      alt: "The first Ethereum Classic logo",
      caption: "The first logo, July 2016",
    },
    neoLogo: {
      heading: "Where the Neo Logo Comes From",
      origin:
        "The Neo Logo originated with b3n back in 2016. dax-classix put b3n's flat mark in the header of the new ethereumclassic.org on 2016-08-12 ([commit 7de9714](flatHeader)), and two days later the site's credits listed b3n for \"Logo Design & Graphics\" ([commit b903161](flatCredit)). On 2016-08-23 arvicco added b3n's design sheet to the Media Kit ([etc.svg](designSheet)). It shows the mark on its own, in a circle and with the wordmark, and b3n signed it with this note.",
      picture: {
        alt: "b3n's design sheet, the flat logo alone, in a circle and with the wordmark, signed b3n",
        caption: "b3n's design sheet, August 2016",
      },
      kept: "The site kept that mark in its header through its rebuilds in 2019 and 2021 ([icons.js](flatIcons)).",
      redrawn:
        "Istora redrew the mark in October 2026 as the Neo Logo. The new drawing is symmetrical from left to right and a touch wider, with its width at 0.618 of its height, the golden ratio. It has been this site's logo since 2027-01-01.",
    },
    lalLogo: {
      heading: "Where the Lal Logo Comes From",
      origin:
        "The faceted gem sat in the middle of the first logo in July 2016. On 2016-08-23 arvicco added it to the Media Kit on its own, without the web around it ([commit 19e45d1](gemAlone)). The Media Kit doesn't say who drew it.",
      picture: {
        alt: "The 2016 faceted gem in four greens, with the Ethereum Classic wordmark beneath it",
        caption: "The original gem, August 2016",
      },
      rebuilt:
        "lal rebuilt the gem as a vector in 2026, working from images Ethereum Classic already publishes ([README](lalReadme)).",
    },
  },
  folders: {
    logoNetwork: "The first logo, the gem in its web of dots and lines",
    logoEtc: "The original faceted gem, in green, black and white",
    logoWebsite: "The flat logo from the old website",
    logoMatte: "b3n's 2016 design sheet for the flat logo",
    guide: "The 2025 logo brand guide (PDF)",
  },
  variants: {
    heading: "Neo Logo Variants",
    text: "The Neo Logo can be drawn three ways. Solid is one flat fill, Tones has a lighter top piece and a darker chevron, and Outline is a single line. Pick a colour and the previews and downloads change to match.",
    colour: "Colour",
    custom: "Custom colour",
    showing: "Showing the Neo Logo in {name}, {hex}.",
    noScript: "The files are in Media Kit green. Turn on JavaScript to pick another colour.",
    modes: {
      solid: "Solid",
      tones: "Tones",
      outline: "Outline",
    },
    swatches: {
      mediaKit: "Media Kit green",
      accentDark: "Accent green, dark",
      accentLight: "Accent green, light",
      ink: "Ink",
      paper: "Paper",
      white: "White",
      gold: "Gold",
      purple: "Purple",
      custom: "Custom",
    },
  },
  usage: {
    heading: "Using the Logos",
    text: "Use the Neo Logo for most things. It can be any colour, so it suits websites, apps, documents and anything with a light and a dark theme. Use the Lal Logo when you want the classic green gem as it is, for example on a sticker, a coin or merchandise.",
    rules: [
      "Keep the Neo Logo flat and in one colour at a time. Green, black and white are the usual choices. Don't add facets to it.",
      "Use the Lal Logo only in its full-colour file. Don't recolour it, flatten it to one colour or turn it into an outline.",
      "Don't put a gradient inside either logo. A soft glow around it is fine.",
      "Leave clear space around the logo, at least half its width on every side.",
      "Don't go smaller than 24 px tall on screen or 8 mm in print, or the pieces start to merge.",
      "Use the files as they are. Don't redraw, stretch, rotate or skew the logo, and don't add a stroke or a drop shadow.",
      "Don't place the logo on a busy image or inside another shape.",
      "Don't use the logo to suggest that a product or company speaks for Ethereum Classic.",
    ],
    terms:
      "Both logos are free to use with credit. The licence and the credit to give are on the {legal} page.",
    legal: "Legal",
  },
  colours: {
    heading: "Colours",
    text: "These are the site's colours, given in OKLCH with hex values alongside. The dark theme is the main one and the light theme is for long reading. Each surface uses one accent colour. Purple and gold stand for Ethereum and Bitcoin, the two chains Ethereum Classic descends from, and are used for lines and outlines only.",
    token: "Token",
    dark: "Dark",
    light: "Light",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy {value}",
    names: {
      ink: ["Ink", "The background"],
      deep: ["Deep", "Raised surfaces"],
      accent: ["Accent", "Links, highlights and the mark"],
      head: ["Head", "Headings and the mark on ink"],
      mediaKit: ["Media Kit green", "The 2016 gem's green, the variants' default"],
      purple: ["Purple", "The Ethereum side, strokes only"],
      gold: ["Gold", "The Bitcoin side, strokes only"],
      fault: ["Fault", "Errors only"],
    },
  },
  type: {
    heading: "Typography",
    text: "The site uses four font families, all self-hosted and open source. Their licence is on the {legal} page.",
    legal: "Legal",
    roles: {
      display: "{family}, Display, the headings.",
      text: "{family}, Text, everything you read.",
      wordmark: "{family}, Wordmark, Poppins Light.",
      figures: "{family}, Figures, numbers and labels.",
    },
  },
  mediaKit: {
    heading: "The Full Media Kit",
    text: "The {repo} repository on GitHub has the original files, along with wordmarks, the Powered by ETC button, conference artwork and the older brand guides. The logos on this page come from these parts of it:",
    repo: "ethereumclassic/Media_Kit",
  },
};

export type BrandUi = typeof en;

export type BrandStrings = DeepPartial<BrandUi>;

const strings: Record<string, BrandStrings> = {
  ar,
  de,
  el,
  es,
  fr,
  he,
  hi,
  hr,
  it,
  ja,
  ko,
  ms,
  nl,
  ru,
  th,
  zh,
};

export const brandTables = { en, full: strings };

export const brandUi = localized<BrandUi>(en, (locale) => strings[locale]);
