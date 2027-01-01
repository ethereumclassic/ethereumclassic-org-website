import type { Ranked } from "../../traffic/view";
import { countryPlaces } from "../landing/world-map";
import { type Ground, Panel } from "../ui/primitives";
import { CountryMap, CountryRows } from "./CountryMap";

export interface TrafficMapStrings {
  mapLabel: string;
  country: string;
  countriesList: string;
}

export function TrafficMap({
  countries,
  strings,
  locale = "en",
  top = 10,
  ground = "ink",
}: {
  ground?: Ground;
  countries: readonly Ranked[];
  strings: TrafficMapStrings;
  locale?: string;
  top?: number;
}) {
  const shown = countries.map((c) => {
    const place = countryPlaces[c.key];
    return {
      code: c.key,
      count: c.count,
      share: c.share,
      ...(place ? { at: [place[0], place[1]] as const } : {}),
    };
  });
  return (
    <Panel as="figure" tone={ground} padding="figure" className="m-0" data-traffic-countries="">
      <CountryMap
        countries={shown}
        strings={strings}
        locale={locale}
        hooks={{ "data-traffic-map": "" }}
      />
      <CountryRows
        countries={shown.slice(0, top)}
        locale={locale}
        cols={{ base: 1, sm: 2 }}
        ground={ground}
        framed={false}
        hooks={{ "aria-label": strings.countriesList }}
        className="mt-v-4"
      />
    </Panel>
  );
}
