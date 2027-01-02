import type { ComponentType } from "react";
import { fill } from "../../i18n/format";
import { intlLocale } from "../../i18n/locales";
import { network } from "../landing/landing.config";
import { graphLinks } from "../landing/landing-data";
import { NetworkMap, type NetworkStrings } from "../landing/Network";
import type { NetworkView } from "../landing/network-data";
import { Attribution, type AttributionSource, type AttributionWords } from "../ui/Attribution";
import { MoreLink } from "../ui/MoreLink";
import {
  cx,
  figureLabel,
  type Ground,
  groundFill,
  Heading,
  Kicker,
  linkTitle,
  Panel,
  rowRule,
} from "../ui/primitives";
import { CountryRows } from "./CountryMap";
import { formatTime } from "./live-format";

const swatch: Record<string, string> = {
  "core-geth": "bg-accent",
  besu: "bg-amber",
  nethermind: "bg-eth",
  getc: "bg-head",
  fukuii: "bg-fault",
  retc: "bg-info",
  other: "bg-line-strong",
};

export async function networkLinks(
  locale: string,
): Promise<{ clients?: string; releasesOf?: { name: string; href?: string } }> {
  const link = await graphLinks();
  const releasesOf = link(network.releasesOf, locale);
  return {
    clients: link(network.clients, locale)?.href,
    releasesOf: releasesOf ? { name: releasesOf.title, href: releasesOf.href } : undefined,
  };
}

export function NetworkSection({
  view,
  strings,
  links,
  sources,
  words,
  topCountries = 8,
  locale = "en",
  className,
  icon: Icon,
  ground = "ink",
}: {
  ground?: Ground;
  view: NetworkView;
  strings: NetworkStrings;
  links: { clients?: string; releasesOf?: { name: string; href?: string } };
  sources: AttributionSource[];
  words: AttributionWords;
  topCountries?: number;
  locale?: string;
  className?: string;
  icon?: ComponentType<{ className?: string }>;
}) {
  const whole = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 });
  const pct = new Intl.NumberFormat(intlLocale(locale), {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const top = view.countries.slice(0, topCountries);
  const client = links.releasesOf?.name ?? view.releasesOf;
  const releaseName = (version: string) =>
    version === "rest"
      ? strings.otherReleases
      : version === "other"
        ? strings.namedBuilds
        : version;
  const biggestRelease = Math.max(...view.releases.map((r) => r.count), 1);

  return (
    <section
      id="nodes"
      className={className}
      aria-labelledby="net-h"
      data-network=""
      data-pagefind-ignore=""
    >
      <div className="mb-v-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-v-2">
        <h2 id="net-h" className="m-0">
          {Icon ? <Icon className="me-[0.4em] text-dim" /> : null}
          {strings.heading}
        </h2>
        <Attribution
          icon
          time={view.figure.fetchedAt}
          timeText={formatTime(view.figure.fetchedAt, locale)}
          sources={sources}
          words={words}
          stale={view.figure.stale}
        />
      </div>
      <p className="mb-v-6 max-w-[60ch] text-essay/normal text-copy" data-network-lead="">
        {fill(strings.lead, {
          nodes: whole.format(view.total),
          countries: whole.format(view.countries.length),
        })}
      </p>

      <Panel as="figure" tone={ground} padding="figure" joinedBelow className="m-0">
        <NetworkMap view={view} strings={strings} locale={locale} />
      </Panel>

      <dl
        className="m-0 flex flex-wrap gap-hairline overflow-hidden rounded-b-md border border-t-0 border-inset-line bg-line"
        aria-label={strings.regionsLabel}
        data-network-regions=""
      >
        {view.continents.map((c) => (
          <div key={c.key} className={cx("min-w-28 flex-1 px-4 py-v-3", groundFill[ground])}>
            <dt className={figureLabel}>{strings.regions[c.key]}</dt>
            <dd className="mt-v-1 font-mono text-ui font-medium text-head">
              {whole.format(c.count)}{" "}
              <span className="text-meta font-normal text-dim">
                {pct.format(c.count / view.total)}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <Kicker as="h3" size="micro" mono tone="dim" className="mt-v-6 mb-v-2">
        {strings.countriesLabel}
      </Kicker>
      <CountryRows
        countries={top.map(({ code, count }) => ({ code, count }))}
        locale={locale}
        cols={{ base: 2, md: 4 }}
        ground={ground}
        hooks={{ "data-network-countries": "" }}
      />

      <div className="mt-v-12 grid gap-x-10 gap-v-10 md:grid-cols-2 md:gap-x-8 md:gap-v-8">
        <div data-network-clients="">
          <Heading level={3} id="clients" className="mb-v-4">
            {strings.clientsHeading}
          </Heading>
          <div className="flex h-3 gap-0.5" aria-hidden="true">
            {view.clients.map((c) => (
              <span
                key={c.client}
                className={cx("block h-full min-w-1 rounded-xs", swatch[c.client] ?? swatch.other)}
                style={{ flexGrow: c.count, flexBasis: 0 }}
              />
            ))}
          </div>
          <ul className="m-0 mt-v-4 list-none p-0">
            {view.clients.map((c) => (
              <li
                key={c.client}
                className={cx("flex items-baseline gap-3 py-line-y", rowRule)}
                data-client={c.client}
              >
                <span
                  className={cx(
                    "inline-block size-2.5 shrink-0 self-center rounded-xs",
                    swatch[c.client] ?? swatch.other,
                  )}
                  aria-hidden="true"
                />
                <span className="flex-1 text-ui text-head">
                  {c.client === "other" ? strings.otherClients : c.name}
                </span>
                <span className="font-mono text-ui text-copy">{whole.format(c.count)}</span>
                <span className="w-14 text-end font-mono text-meta text-dim">
                  {pct.format(c.share)}
                </span>
              </li>
            ))}
          </ul>
          {links.clients ? (
            <p className="mt-v-3">
              <MoreLink href={links.clients}>{strings.clientsLink}</MoreLink>
            </p>
          ) : null}
        </div>

        {view.releases.length > 0 ? (
          <div data-network-releases="">
            <div className="mb-v-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-v-2">
              <Heading level={3} id="releases" className="m-0">
                {links.releasesOf?.href ? (
                  <a href={links.releasesOf.href} className={linkTitle}>
                    {fill(strings.releasesHeading, { client })}
                  </a>
                ) : (
                  fill(strings.releasesHeading, { client })
                )}
              </Heading>
              <Attribution
                icon
                note={fill(strings.releasesText, { client })}
                time={view.figure.fetchedAt}
                timeText={formatTime(view.figure.fetchedAt, locale)}
                sources={sources}
                words={words}
                stale={view.figure.stale}
              />
            </div>
            <ul className="m-0 list-none p-0">
              {view.releases.map((r) => (
                <li
                  key={r.version}
                  className={cx(
                    "grid grid-cols-[7.5rem_1fr_auto] items-center gap-x-3 gap-v-3 py-line-y",
                    rowRule,
                  )}
                  data-release={r.version}
                >
                  <span
                    className={cx(
                      "truncate text-ui",
                      r.version.startsWith("v") ? "font-mono text-head" : "text-copy",
                    )}
                  >
                    {releaseName(r.version)}
                  </span>
                  <span className="block h-1.5" aria-hidden="true">
                    <span
                      className={cx(
                        "block h-full min-w-1 rounded-xs",
                        r.version.startsWith("v") ? "bg-accent" : "bg-line-strong",
                      )}
                      style={{ width: `${(r.count / biggestRelease) * 100}%` }}
                    />
                  </span>
                  <span className="font-mono text-ui text-copy">
                    {whole.format(r.count)}
                    <span className="sr-only"> ({pct.format(r.share)})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
