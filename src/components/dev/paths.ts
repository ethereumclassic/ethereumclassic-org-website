// The folder is a route parameter because Astro skips files starting with an underscore. It gets a
// value only under `astro dev`, so no build writes these pages.

export const DEV_SEGMENT = "__dev";
export const DEV_PATH = `/${DEV_SEGMENT}/`;

export type LabId = "index" | "knobs" | "hero" | "lookbook" | "og" | "translations";

export interface Lab {
  id: LabId;
  path: string;
  label: string;
  about: string;
}

export const labs: readonly Lab[] = [
  { id: "index", path: DEV_PATH, label: "Dev", about: "This list." },
  {
    id: "knobs",
    path: `${DEV_PATH}knobs/`,
    label: "Knobs",
    about:
      "Every shared component under the knobs of tokens.css and global.css, with a panel to turn them.",
  },
  {
    id: "hero",
    path: `${DEV_PATH}hero/`,
    label: "Hero",
    about:
      "A scene of the landing's story on one screen at a time, with the statue moved and sized.",
  },
  {
    id: "lookbook",
    path: `${DEV_PATH}lookbook/`,
    label: "Lookbook",
    about: "One page of each kind on a laptop, a tablet and a phone, in both themes.",
  },
  {
    id: "og",
    path: `${DEV_PATH}og/`,
    label: "OG Images",
    about: "The image, title and description a link to each kind of page shows when it is shared.",
  },
  {
    id: "translations",
    path: `${DEV_PATH}translations/`,
    label: "Translations",
    about: "How many pages each language has, and the pages still to do.",
  },
];

export const labPath = (id: LabId): string => labs.find((lab) => lab.id === id)?.path ?? DEV_PATH;

export function devPaths(dev: boolean): { params: { dev: string } }[] {
  return dev ? [{ params: { dev: DEV_SEGMENT } }] : [];
}

export const movedLabs: Readonly<Record<string, string>> = {
  "/__knobs/": labPath("knobs"),
  "/__hero/": labPath("hero"),
};

export function movedLab(url: string): string | undefined {
  const at = url.search(/[?#]/);
  const path = at < 0 ? url : url.slice(0, at);
  const rest = at < 0 ? "" : url.slice(at);
  const to = movedLabs[path.endsWith("/") ? path : `${path}/`];
  return to ? `${to}${rest}` : undefined;
}
