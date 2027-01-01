import { type MouseEvent, useLayoutEffect, useRef, useState } from "react";
import { chipClass, cx } from "../ui/primitives";
import { searchHref } from "./search-model";

export interface ExampleChipsStrings {
  label: string;
  pool: readonly string[];
  initial: readonly string[];
}

export function pickExamples(pool: readonly string[], count: number): string[] {
  const left = [...pool];
  const out: string[] = [];
  while (out.length < count && left.length > 0) {
    const [term] = left.splice(Math.floor(Math.random() * left.length), 1);
    if (term) out.push(term);
  }
  return out;
}

function fitChips(list: HTMLUListElement) {
  const items = Array.from(list.children) as HTMLElement[];
  for (const item of items) item.hidden = false;
  const top = items[0]?.offsetTop ?? 0;
  for (const item of items) item.hidden = item.offsetTop > top;
}

export function ExampleChips({
  strings,
  action,
  onPick,
  onTerms,
  stayOnFocus = false,
}: {
  strings: ExampleChipsStrings;
  action: string;
  onPick: (term: string) => void;
  onTerms: (terms: readonly string[]) => void;
  stayOnFocus?: boolean;
}) {
  const [terms, setTerms] = useState<readonly string[]>(strings.initial);
  const [picked, setPicked] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const random = pickExamples(strings.pool, strings.initial.length);
    setTerms(random);
    setPicked(true);
    onTerms(random);
  }, [strings.pool, strings.initial.length, onTerms]);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element || terms.length === 0) return;
    fitChips(element);
    const observer = new ResizeObserver(() => fitChips(element));
    if (element.parentElement) observer.observe(element.parentElement);
    observer.observe(element);
    return () => observer.disconnect();
  }, [terms]);

  const click = (event: MouseEvent<HTMLAnchorElement>, term: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onPick(term);
  };

  return (
    <ul
      ref={list}
      data-search-chips=""
      data-picked={picked ? "" : undefined}
      aria-label={strings.label}
      className={cx(
        // max-h-7.5 is one chip with its borders (29.7 px), so a wrapped chip is cut and a
        // border is not.
        "m-0 me-1 ms-2 hidden max-h-7.5 max-w-1/3 min-w-0 flex-[0_1_auto] list-none flex-wrap gap-x-1.5 gap-v-1.5 overflow-hidden p-0",
        "lg:flex lg:group-data-[filled]/field:hidden lg:group-has-[input:not(:placeholder-shown)]/field:hidden",
        !stayOnFocus && "lg:group-has-[input:focus]/field:hidden",
        "data-[picked]:animate-[chips-in_0.2s_ease-out] motion-reduce:animate-none",
      )}
    >
      {terms.map((term) => (
        <li key={term} className="m-0 flex">
          <a
            href={searchHref(action, term)}
            onClick={(e) => click(e, term)}
            className={chipClass(undefined, "pill", true)}
          >
            {term}
          </a>
        </li>
      ))}
    </ul>
  );
}
