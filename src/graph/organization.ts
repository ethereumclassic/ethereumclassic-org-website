// Only accounts the project lists as its own belong here. The second X account, @ETC_Network, is
// retired.

import { getEntry } from "astro:content";
import { absoluteIcon, iconPaths } from "../layouts/head";
import { homeJsonLd, type JsonLd } from "./jsonld";

export const officialChannels = [
  { id: "eth-classic-x", kind: "x" },
  { id: "ethereum-classic-discord", kind: "discord" },
] as const;

export const officialGithub = "https://github.com/ethereumclassic";

export async function officialSameAs(): Promise<string[]> {
  const out: string[] = [];
  for (const { id, kind } of officialChannels) {
    const entry = await getEntry("project", id);
    const links = (entry?.data as { links?: { kind: string; url: string }[] } | undefined)?.links;
    const link = links?.find((l) => l.kind === kind);
    if (link) out.push(link.url);
  }
  return [...out, officialGithub];
}

export async function landingJsonLd(input: {
  site: string;
  name: string;
  url: string;
  locale: string;
}): Promise<JsonLd> {
  return homeJsonLd({
    ...input,
    logo: absoluteIcon(iconPaths.large, input.site),
    sameAs: await officialSameAs(),
  });
}
