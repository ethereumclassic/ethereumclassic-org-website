// Hits are plain links, not listbox options, so a screen reader's own link and list navigation
// works on them.

import {
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  type SubmitEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { progress } from "../layout/progress";
import { cx, Field, type FieldProps, IconButton, Kbd, Panel } from "../ui/primitives";
import {
  collectFirst,
  collectMore,
  collectPages,
  searchLimits as limits,
  pageParam,
  searchAll,
} from "./collect";
import { ExampleChips, type ExampleChipsStrings } from "./ExampleChips";
import { useSlashKey } from "./keys";
import {
  hubSearch,
  keywordSearch,
  loadPagefind,
  type PagefindResult,
  primePagefind,
} from "./pagefind";
import { SearchIcon } from "./SearchIcon";
import { Results } from "./SearchResults";
import { groupHits, isChainQuery, isExplorerQuery, searchHref } from "./search-model";
import { MotionScope, useResultsMotion } from "./search-motion";
import { doneState, type SearchStrings, type State, type Variant } from "./search-types";
import { type PlaceholderExamples, useTypedPlaceholder } from "./typed-placeholder";
import { useOutsidePress, usePageAddress, useServerHandoff } from "./use-search-dom";

const SearchField = Field as (
  props: FieldProps & { ref?: RefObject<HTMLInputElement | null> },
) => ReactNode;

const resultsAt: Record<Variant, string> = {
  header:
    "absolute inset-x-0 top-full z-menu mt-v-1.5 max-h-[min(64vh,560px)] scroll-pt-2 scroll-pb-14 overflow-y-auto px-2 pt-v-1 text-start",
  page: "mt-v-5",
};

export interface SearchBoxProps {
  variant: Variant;
  action: string;
  explorers: string;
  strings: SearchStrings;
  slashKey?: boolean;
  examples?: PlaceholderExamples;
  chips?: ExampleChipsStrings;
  chipsOnFocus?: boolean;
}

/**
 * A search costs up to 26 small fragment requests, so this pause in ms keeps a steadily typed
 * word to one search.
 */
const typingPause = 150;

const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

const steppable =
  "[data-search-results]:not([hidden]) :is([data-search-hit] > a, [data-explorer-hint] a, [data-search-all] a)";

export function stepFocus(
  form: HTMLElement | null,
  field: HTMLInputElement | null,
  step: 1 | -1,
): boolean {
  if (!form || !field) return false;
  const links = Array.from(form.querySelectorAll<HTMLAnchorElement>(steppable));
  if (links.length === 0) return false;
  const at = links.indexOf(document.activeElement as HTMLAnchorElement);
  if (at === -1) {
    if (document.activeElement !== field || step < 0) return false;
    links[0].focus();
    return true;
  }
  const next = at + step;
  if (next < 0) field.focus();
  else links[Math.min(next, links.length - 1)].focus();
  return true;
}

export function SearchBox(props: SearchBoxProps) {
  return (
    <MotionScope>
      <Box {...props} />
    </MotionScope>
  );
}

function Box({
  variant,
  action,
  explorers,
  strings,
  slashKey,
  examples,
  chips,
  chipsOnFocus,
}: SearchBoxProps) {
  const id = useId();
  const inputId = `${id}-q`;
  const resultsId = `${id}-results`;
  const exampleId = `${id}-example`;
  const [query, setQuery] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const [open, setOpen] = useState(variant !== "header");
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLFormElement>(null);
  const results = useRef<PagefindResult[]>([]);
  const landedPage = useRef(1);
  const lastDone = useRef<State>({ status: "idle" });
  const immediate = useRef(false);
  const [chipTerms, setChipTerms] = useState<readonly string[]>(chips?.initial ?? []);
  const typed = useMemo(() => {
    const words = examples?.words.filter((word) => !chipTerms.includes(word));
    return examples && words?.length ? { ...examples, words } : examples;
  }, [examples, chipTerms]);

  useTypedPlaceholder(input, typed);

  const pick = useCallback((term: string) => {
    immediate.current = true;
    setQuery(term);
    setOpen(true);
    input.current?.focus();
  }, []);

  const term = query.trim();
  const chain = isExplorerQuery(term);
  const replaces = chain || state.status === "done";

  // The query is read from the URL the form landed on. A word typed before the island hydrated
  // must stay.
  useEffect(() => {
    const params = variant === "page" ? new URLSearchParams(window.location.search) : undefined;
    const typed = input.current?.value ?? "";
    const fromUrl = params ? (params.get("q") ?? "") : "";
    if (typed || fromUrl) setQuery(typed || fromUrl);
    if (!params) return;
    landedPage.current = pageParam(params.get("page"));
  }, [variant]);

  const server = useServerHandoff(variant, replaces);

  const onSlash = useCallback((event: globalThis.KeyboardEvent) => {
    event.preventDefault();
    input.current?.focus();
    input.current?.select();
    setOpen(true);
  }, []);
  useSlashKey(slashKey, onSlash);

  useEffect(() => {
    const term = query.trim();
    if (!term || isChainQuery(term)) {
      setState({ status: "idle" });
      return;
    }
    let current = true;
    const pause = immediate.current ? 0 : typingPause;
    immediate.current = false;
    let running = true;
    const stop = () => {
      if (running) progress.done();
      running = false;
    };
    progress.start();
    setState({ status: "loading", query: term });
    (async () => {
      try {
        const paused = sleep(pause);
        const pagefind = await loadPagefind();
        if (!current) return;
        pagefind.preload(term).catch(() => {});
        pagefind.preload(term, hubSearch).catch(() => {});
        pagefind.preload(term, keywordSearch(term)).catch(() => {});
        await paused;
        if (!current) return;
        const search = await searchAll(pagefind, term);
        if (!search || !current) return;
        const first = await collectFirst(search, term, limits[variant]);
        const collected = await collectPages(
          search.results,
          term,
          first,
          variant === "page" ? landedPage.current : 1,
          limits.page.load,
        );
        landedPage.current = 1;
        if (!current) return;
        results.current = search.results;
        setState(doneState(term, collected));
      } catch {
        if (current) setState({ status: "error", query: term });
      } finally {
        stop();
      }
    })();
    return () => {
      current = false;
      stop();
    };
  }, [query, variant]);

  usePageAddress(query, variant);

  const showMore = async () => {
    if (state.status !== "done" || state.more) return;
    const read = state.read;
    const query = state.query;
    setState({ ...state, more: true });
    progress.start();
    try {
      const collected = await collectMore(
        results.current,
        query,
        { hits: state.hits, total: state.total, read },
        limits.page.load,
      );
      setState((now) =>
        now.status !== "done" || now.query !== query
          ? now
          : { ...now, ...collected, groups: groupHits(collected.hits), more: false },
      );
    } catch {
      setState((now) =>
        now.status === "done" && now.query === query ? { ...now, more: false } : now,
      );
    } finally {
      progress.done();
    }
  };

  const close = useCallback(() => setOpen(false), []);
  useOutsidePress(root, variant === "header", close);

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (variant === "page") event.preventDefault();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === "Escape" && variant === "header") {
      if (document.activeElement !== input.current) input.current?.focus();
      input.current?.blur();
      setOpen(false);
    }
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && variant === "header") {
      if (stepFocus(root.current, input.current, event.key === "ArrowDown" ? 1 : -1)) {
        event.preventDefault();
      }
    }
  };

  const showPanel = open && term.length > 0 && (!server.shown || replaces);
  const searchUrl = searchHref(action, term);

  useEffect(() => {
    if (state.status !== "loading") lastDone.current = state;
  }, [state]);
  const view =
    state.status === "loading" && lastDone.current.status === "done" ? lastDone.current : state;
  const motion = useResultsMotion(
    view.status === "done" ? view.groups.flatMap((group) => group.hits.map((hit) => hit.url)) : [],
    server.hits,
  );
  const resultsProps = {
    ...motion?.panel,
    id: resultsId,
    "data-search-results": "",
    "aria-live": "polite",
    "aria-busy": state.status === "loading" || undefined,
    hidden: !showPanel,
    className: resultsAt[variant],
  } as const;
  const ResultsBox = motion?.Panel ?? "div";
  const list = showPanel ? (
    <Results
      variant={variant}
      motion={motion}
      state={view}
      chain={chain}
      term={term}
      searchUrl={searchUrl}
      explorers={explorers}
      strings={strings}
      onMore={showMore}
    />
  ) : null;

  return (
    <search>
      <form
        ref={root}
        method="get"
        action={action}
        data-search={variant}
        onSubmit={onSubmit}
        onKeyDown={onKeyDown}
        onFocus={() => {
          setOpen(true);
          primePagefind();
        }}
        className="relative"
      >
        <label htmlFor={inputId} data-visually-hidden="" className="sr-only">
          {strings.label}
        </label>
        <SearchField
          size="lg"
          hooks={{ "data-search-field": "", "data-filled": query ? "" : undefined }}
          boxClassName="group/field"
          className={cx(
            "text-ellipsis placeholder:text-ellipsis [&::-webkit-search-cancel-button]:hidden",
            chips &&
              (chipsOnFocus
                ? "lg:min-w-96 lg:flex-[1_1_24rem]"
                : "lg:min-w-72 lg:flex-[1_1_18rem]"),
          )}
          ref={input}
          id={inputId}
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={examples?.still ?? strings.placeholder}
          autoComplete="off"
          spellCheck={false}
          aria-controls={resultsId}
          aria-describedby={examples ? exampleId : undefined}
          aria-keyshortcuts={slashKey ? "/" : undefined}
          title={slashKey ? strings.shortcut : undefined}
          trailing={
            <>
              {slashKey ? (
                <Kbd size="meta" data-shortcut="" className="pointer-coarse:hidden">
                  /
                </Kbd>
              ) : null}
              {chips ? (
                <ExampleChips
                  strings={chips}
                  action={action}
                  onPick={pick}
                  onTerms={setChipTerms}
                  stayOnFocus={chipsOnFocus}
                />
              ) : null}
              <IconButton type="submit" size="field" label={strings.submit} variant="primary">
                <SearchIcon size="xs" />
              </IconButton>
            </>
          }
        />
        {examples ? (
          <span id={exampleId} data-visually-hidden="" className="sr-only">
            {examples.still}
          </span>
        ) : null}
        {variant === "header" ? (
          <Panel as={ResultsBox} {...resultsProps} variant="popover" padding="none">
            {list}
          </Panel>
        ) : (
          <ResultsBox {...resultsProps}>{list}</ResultsBox>
        )}
      </form>
    </search>
  );
}
