import type { APIRoute } from "astro";
import { getGraph } from "../graph/index";
import { defaultLocale } from "../i18n/locales";
import { ui } from "../i18n/ui";
import { entityTypes } from "../schemas/entity-types";
import { llmsTxt } from "../surfaces/catalog";
import { textResponse } from "../surfaces/respond";

export const GET: APIRoute = async ({ site }) => {
  const t = ui(defaultLocale);
  return textResponse(
    llmsTxt(await getGraph(), {
      site: String(site),
      locale: defaultLocale,
      title: t.siteName,
      summary:
        "Ethereum Classic is the original Ethereum chain, a proof-of-work smart contract platform that kept the chain unchanged after the DAO fork in 2016. This site covers its clients, wallets, forks, ECIPs, people and history.",
      typeLabels: Object.fromEntries(entityTypes.map((type) => [type, t.types[type][1]])) as never,
    }),
  );
};
