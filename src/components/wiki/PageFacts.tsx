import { Fragment } from "react";
import { ChevronDownIcon } from "../ui/Icons";
import { cx, disclosureChevron } from "../ui/primitives";

export interface PageFact {
  label: string;
  count: number;
}

export function PageFacts({ label, facts }: { label: string; facts: readonly PageFact[] }) {
  const shown = facts.filter((fact) => fact.count > 0);
  const chevron = (
    <ChevronDownIcon className={cx(disclosureChevron, "ms-1.5 inline-block align-middle")} />
  );
  if (shown.length === 0)
    return (
      <span className="min-w-0">
        {label}
        {chevron}
      </span>
    );
  return (
    <>
      <span className="sr-only">{label}</span>
      <span className="min-w-0">
        {shown.map((fact, i) => (
          <Fragment key={fact.label}>
            {i > 0 && <wbr />}
            <span
              data-page-fact=""
              className="whitespace-nowrap not-last:after:px-[0.5em] not-last:after:content-['·']"
            >
              {fact.label} <span className="font-mono tabular-nums">{fact.count}</span>
              {i === shown.length - 1 && chevron}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
