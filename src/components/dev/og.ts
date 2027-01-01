import { decodeEntities } from "../../html";

export interface OgPage {
  label: string;
  path: string;
}

export const ogPages: readonly OgPage[] = [
  { label: "Home", path: "/" },
  {
    label: "Blog Post with a Banner",
    path: "/blog/2023-09-20-understanding-and-mitigating-re-orgs/",
  },
  { label: "Older Blog Post", path: "/blog/2016-07-11-crypto-decentralist-manifesto/" },
  { label: "Blog Post with a Small Picture", path: "/blog/2017-03-30-accounts-and-states/" },
  { label: "Video", path: "/videos/2024-09-29-pow-summit-day-2-stage-2/" },
  { label: "Community Call", path: "/community-call-60/" },
  { label: "Explore", path: "/explore/" },
  { label: "News", path: "/news/" },
  { label: "Essay", path: "/why-genesis/" },
  { label: "Project", path: "/core-geth/" },
  { label: "Project with No Text", path: "/aax/" },
  { label: "Hub", path: "/wallets/" },
  { label: "Stats", path: "/stats/" },
  { label: "PQAI", path: "/pqai/" },
];

export interface OgTags {
  title: string;
  description: string;
  images: { src: string; width: string; height: string }[];
}

export function ogTags(html: string): OgTags | undefined {
  const og: OgTags = { title: "", description: "", images: [] };
  for (const [tag] of html.matchAll(/<meta\b(?:"[^"]*"|[^">])*>/g)) {
    const property = /\sproperty="og:([^"]*)"/.exec(tag)?.[1];
    const content = decodeEntities(/\scontent="([^"]*)"/.exec(tag)?.[1] ?? "");
    const image = og.images.at(-1);
    if (property === "title" || property === "description") og[property] ||= content;
    else if (property === "image") {
      // The tag names the public site, and this server has the same file.
      const { pathname, search } = new URL(content);
      og.images.push({ src: `${pathname}${search}`, width: "", height: "" });
    } else if (property === "image:width" && image) image.width = content;
    else if (property === "image:height" && image) image.height = content;
  }
  return og.images.length > 0 ? og : undefined;
}
