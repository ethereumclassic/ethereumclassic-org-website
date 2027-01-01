// Work shipped under licences that require credit. The statue model and the Media Kit logo are CC
// BY 4.0, all fonts are SIL OFL 1.1.

import { brandUi } from "../i18n/brand";
import { landingUi } from "../i18n/landing";
import { scriptFaces } from "../styles/script-fonts";
import { logos, typefaces } from "./data";

export const oflUrl = "https://openfontlicense.org/open-font-license-official-text/";

export const fontFamilies: readonly string[] = [
  ...typefaces.map((f) => f.family),
  ...scriptFaces.map((f) => f.name),
];

export function thirdPartyCredits(locale: string) {
  const l = landingUi(locale);
  const b = brandUi(locale).logos.lalLogo;
  const lal = logos.find((logo) => logo.id === "lalLogo");
  return {
    statue: { text: l.statueCredit, href: l.statueCreditUrl },
    lalLogo: { name: b.name, text: b.licence, hash: `#logo-${lal?.base}` },
  };
}
