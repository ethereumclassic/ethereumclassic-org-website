import { useId } from "react";
import type { LandingUi } from "../../i18n/landing";
import { cx, Heading } from "../ui/primitives";
import type { ExampleChipsStrings } from "./ExampleChips";
import { SearchBox } from "./SearchBox";
import type { SearchStrings } from "./search-types";
import type { PlaceholderExamples } from "./typed-placeholder";

export interface ExploreStrings {
  heading: string;
  examples: PlaceholderExamples;
  chips: ExampleChipsStrings;
}

export function exploreStrings(l: LandingUi): ExploreStrings {
  return {
    heading: l.search.heading,
    examples: { words: l.search.examples, still: l.search.example },
    chips: {
      label: l.search.chipsLabel,
      pool: [...l.search.examples, ...l.search.more],
      initial: l.search.more.slice(0, 3),
    },
  };
}

export interface ExploreSearchProps {
  action: string;
  explorers: string;
  strings: SearchStrings;
  explore: ExploreStrings;
  headingId?: string;
  headingLevel?: 1 | 2 | false;
  variant?: "header" | "page";
  slashKey?: boolean;
  typing?: boolean;
  className?: string;
}

export function ExploreSearch({
  action,
  explorers,
  strings,
  explore,
  headingId,
  headingLevel = 2,
  variant = "header",
  slashKey,
  typing = true,
  className,
}: ExploreSearchProps) {
  const own = useId();
  const id = headingId ?? `${own}-h`;
  const examples = typing ? explore.examples : { words: [], still: explore.examples.still };
  return (
    <div className={cx("text-center", className)}>
      {headingLevel && (
        <Heading
          level={headingLevel}
          look="display"
          id={id}
          className="m-0 max-sm:text-[clamp(2.5rem,12vw,3rem)]"
        >
          {explore.heading}
        </Heading>
      )}
      <div
        data-explore-search=""
        data-pagefind-ignore=""
        className="relative mx-auto mt-v-8 max-w-panel text-start"
      >
        <SearchBox
          variant={variant}
          action={action}
          explorers={explorers}
          strings={strings}
          examples={examples}
          chips={explore.chips}
          chipsOnFocus={!typing}
          slashKey={slashKey}
        />
      </div>
    </div>
  );
}
