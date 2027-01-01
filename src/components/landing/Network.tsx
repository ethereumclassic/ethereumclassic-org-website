import { CountryMap } from "../data/CountryMap";
import type { ContinentKey, NetworkView } from "./network-data";

export interface NetworkStrings {
  heading: string;
  lead: string;
  mapLabel: string;
  country: string;
  countriesLabel: string;
  regionsLabel: string;
  regions: Record<ContinentKey, string>;
  clientsHeading: string;
  otherClients: string;
  clientsLink: string;
  releasesHeading: string;
  releasesText: string;
  otherReleases: string;
  namedBuilds: string;
}

export function NetworkMap({
  view,
  strings,
  locale = "en",
  className,
}: {
  view: NetworkView;
  strings: Pick<NetworkStrings, "mapLabel" | "country">;
  locale?: string;
  className?: string;
}) {
  return (
    <CountryMap
      countries={view.countries}
      strings={strings}
      locale={locale}
      hooks={{ "data-network-map": "" }}
      className={className}
    />
  );
}
