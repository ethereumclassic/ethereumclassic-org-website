import { fillOrEmpty } from "../../i18n/format";
import { ArrowDownIcon, ArrowOutIcon, ArrowUpIcon, EnterIcon, ExplorerIcon } from "../ui/Icons";
import { MoreLink } from "../ui/MoreLink";
import {
  buttonClass,
  cx,
  entityRowClass,
  entityRowLead,
  Kbd,
  linkQuiet,
  Panel,
  RowList,
  Square,
} from "../ui/primitives";
import type { HitLook } from "./hit-look";
import { offSite } from "./hit-parts";
import { SearchIcon } from "./SearchIcon";
import { duckDuckGoUrl, explorerUrl, otherExplorers } from "./search-model";
import type { SearchStrings } from "./search-types";

const key = "inline-grid min-w-5 place-items-center";

export function Footer({
  query,
  searchUrl,
  strings,
}: {
  query: string;
  searchUrl: string;
  strings: SearchStrings;
}) {
  return (
    <div
      data-search-foot=""
      className="sticky bottom-0 -mx-2 mt-v-2 flex items-center justify-between gap-4 border-t border-line bg-alt px-4 py-v-2.5 text-meta"
    >
      <p data-search-all="" className="m-0 min-w-0">
        <MoreLink href={searchUrl} size="sm" className="max-w-full">
          <span className="truncate">{fillOrEmpty(strings.all, { q: query })}</span>
        </MoreLink>
      </p>
      <p
        aria-hidden="true"
        className="m-0 hidden shrink-0 items-center gap-3 text-dim sm:flex pointer-coarse:hidden"
      >
        <span className="inline-flex items-center gap-1">
          <Kbd className={key}>
            <ArrowUpIcon />
          </Kbd>
          <Kbd className={key}>
            <ArrowDownIcon />
          </Kbd>
          {strings.keys.move}
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd className={key}>
            <EnterIcon />
          </Kbd>
          {strings.keys.open}
        </span>
        <span className="inline-flex items-center gap-1">
          <Kbd className={key}>esc</Kbd>
          {strings.keys.close}
        </span>
      </p>
    </div>
  );
}

export function Skeleton({ look }: { look: HitLook }) {
  const bar = "col-start-2 block rounded-xs bg-line";
  return (
    <RowList
      as="ol"
      aria-hidden="true"
      edge={look.size === "comfortable" ? "bleed" : "framed"}
      className="m-0 mt-v-1"
    >
      {[0.42, 0.3, 0.36].map((width, i) => (
        <li
          // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list of placeholders.
          key={i}
          className={cx(
            entityRowClass(look.size, { lead: true }),
            "pointer-events-none animate-pulse motion-reduce:animate-none",
          )}
          style={{ animationDelay: `${i * 120}ms` }}
        >
          <Square
            size={entityRowLead[look.size]}
            frame="line"
            className="col-start-1 row-span-2 row-start-1 self-start"
          />
          <span className={cx(bar, "mt-v-1 h-3.5")} style={{ width: `${width * 100}%` }} />
          <span className={cx(bar, "mt-v-2 h-2.5 w-11/12")} />
        </li>
      ))}
    </RowList>
  );
}

export function Empty({
  query,
  strings,
  page,
}: {
  query: string;
  strings: SearchStrings;
  page: boolean;
}) {
  return (
    <div
      data-search-status="empty"
      className={cx("flex items-start gap-3.5", page ? "py-v-4" : "px-2 py-v-4")}
    >
      <Square size="md" frame="line">
        <SearchIcon />
      </Square>
      <div className="min-w-0">
        <p
          className={cx("m-0 font-serif text-head wrap-anywhere", page ? "text-h3" : "text-ui")}
          dir="auto"
        >
          {fillOrEmpty(strings.noResults, { q: query })}
        </p>
        <p className="m-0 mt-v-1 text-small text-dim">{strings.emptyHint}</p>
        <p className="m-0 mt-v-2 text-small">
          <a href={duckDuckGoUrl(query)} rel="noopener" className={cx(linkQuiet, offSite)}>
            {strings.duckDuckGo}
          </a>
        </p>
      </div>
    </div>
  );
}

export function ExplorerHint({
  term,
  explorers,
  strings,
  page,
  className,
}: {
  term: string;
  explorers: string;
  strings: SearchStrings;
  page: boolean;
  className?: string;
}) {
  return (
    <div data-explorer-hint="" className={className}>
      <Panel tone={page ? "alt" : "deep"} padding="md" className="flex items-start gap-3.5">
        <Square size="md" frame="accent">
          <ExplorerIcon weight="tool" size="glyph" />
        </Square>
        <div className="min-w-0 flex-1">
          <p className="m-0 text-small text-copy">{strings.explorer.text}</p>
          <p dir="ltr" className="m-0 mt-v-1 font-mono text-meta break-all text-head rtl:text-end">
            {term}
          </p>
          <p className="m-0 mt-v-3 flex flex-wrap items-center gap-x-4 gap-v-2">
            <a href={explorerUrl(term)} rel="noopener" className={buttonClass("primary", "sm")}>
              {strings.explorer.link}
              <ArrowOutIcon />
            </a>
            {otherExplorers(term).map((other) => (
              <a
                key={other.name}
                href={other.href}
                rel="noopener"
                data-explorer-option=""
                className={buttonClass("default", "sm")}
              >
                {other.name}
                <ArrowOutIcon />
              </a>
            ))}
            <a href={explorers} className={cx(linkQuiet, "text-meta")}>
              {strings.explorer.others}
            </a>
          </p>
        </div>
      </Panel>
    </div>
  );
}
