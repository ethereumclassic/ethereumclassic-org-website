export const LOOKBOOK_DIR = ".lookbook/latest";
export const LOOKBOOK_FILES = "/__dev/lookbook/files/";

export interface LookbookPage {
  id: string;
  label: string;
  path: string;
  statue?: boolean;
}

export const lookbookPages: readonly LookbookPage[] = [
  { id: "home", label: "Home", path: "/", statue: true },
  { id: "explore", label: "Explore", path: "/explore/" },
  { id: "news", label: "News", path: "/news/" },
  { id: "post", label: "Blog Post", path: "/blog/2016-07-11-crypto-decentralist-manifesto/" },
  { id: "essay", label: "Essay", path: "/why-genesis/" },
  { id: "project", label: "Project", path: "/core-geth/" },
  { id: "hub", label: "Hub", path: "/wallets/" },
  { id: "stats", label: "Stats", path: "/stats/" },
  { id: "pqai", label: "PQAI", path: "/pqai/" },
];

export const lookbookSizes = [
  { id: "laptop", width: 1440, height: 900 },
  { id: "tablet", width: 820, height: 1180 },
  { id: "phone", width: 390, height: 844 },
] as const;

export const lookbookThemes = ["dark", "light"] as const;

export const lookbookFile = (page: string, size: string, theme: string): string =>
  `${page}-${size}-${theme}.webp`;

export interface LookbookRun {
  generated: string;
  commit: string;
  dirty: boolean;
}
