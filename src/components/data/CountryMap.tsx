import { fill } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { bubbleRadius } from "../landing/network-data";
import { DotMap } from "../ui/DotMap";
import { cx, type Ground, type Hooks, RuledGrid, type RuledGridProps } from "../ui/primitives";

export interface MapCountry {
  code: string;
  count: number;
  share?: number;
  at?: readonly [number, number] | null;
}

export interface CountryMapStrings {
  mapLabel: string;
  country: string;
}

export function countryNamer(locale: string): (code: string) => string {
  let names: Intl.DisplayNames | undefined;
  try {
    names = new Intl.DisplayNames([intlLocale(locale), "en"], { type: "region" });
  } catch {
    names = undefined;
  }
  return (code) => {
    // A code that is no region, such as "unknown" from a log, throws a RangeError.
    try {
      return names?.of(code) ?? code;
    } catch {
      return code;
    }
  };
}

const wholeNumbers = (locale: string) =>
  new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 });

export function CountryMap({
  countries,
  strings,
  locale = "en",
  hooks,
  className,
}: {
  countries: readonly MapCountry[];
  strings: CountryMapStrings;
  locale?: string;
  hooks?: Hooks;
  className?: string;
}) {
  const whole = wholeNumbers(locale);
  const countryName = countryNamer(locale);
  const largest = countries[0]?.count ?? 1;
  const titled = (c: MapCountry) =>
    fill(strings.country, { name: countryName(c.code), n: whole.format(c.count) });
  return (
    <DotMap
      label={fill(strings.mapLabel, { list: countries.slice(0, 5).map(titled).join(", ") })}
      bubbles={countries.flatMap((c) =>
        c.at
          ? [
              {
                key: c.code,
                x: c.at[0],
                y: c.at[1],
                r: bubbleRadius(c.count, largest),
                title: titled(c),
              },
            ]
          : [],
      )}
      svgHooks={hooks}
      className={className}
    />
  );
}

export function CountryRows({
  countries,
  locale = "en",
  cols,
  ground,
  framed = true,
  hooks,
  className,
}: {
  countries: readonly MapCountry[];
  locale?: string;
  cols: RuledGridProps["cols"];
  ground: Ground;
  framed?: boolean;
  hooks?: Hooks & { "aria-label"?: string };
  className?: string;
}) {
  const whole = wholeNumbers(locale);
  const pct = new Intl.NumberFormat(intlLocale(locale), {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const countryName = countryNamer(locale);
  return (
    <RuledGrid
      as="ol"
      cols={cols}
      ground={ground}
      frame={framed}
      className={cx(!framed && "bg-transparent", className)}
      {...hooks}
    >
      {countries.map((c, i) => (
        <li
          key={c.code}
          className="flex items-baseline justify-between gap-3 px-4 py-line-y"
          data-country={c.code}
        >
          <span className="truncate text-ui text-head">
            <span className="me-2 font-mono text-micro text-dim">{i + 1}</span>
            {countryName(c.code)}
          </span>
          <span className="font-mono text-ui text-copy tabular-nums">
            {whole.format(c.count)}
            {c.share === undefined ? null : (
              <>
                {" "}
                <span className="text-meta text-dim">{pct.format(c.share)}</span>
              </>
            )}
          </span>
        </li>
      ))}
    </RuledGrid>
  );
}
