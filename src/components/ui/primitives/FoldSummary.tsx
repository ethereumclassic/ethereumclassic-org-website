// The label is a prop because Astro hands a React component's children over in a wrapper
// element, which would stand between the summary and its text.

import type { ReactNode } from "react";
import { ChevronDownIcon } from "../Icons";
import { cx } from "./cx";
import { disclosureChevron, disclosureSummary } from "./looks";

const sizes = { small: "text-small", ui: "text-ui" } as const;

export interface FoldSummaryProps {
  label: ReactNode;
  size?: keyof typeof sizes;
  padded?: boolean;
  className?: string;
}

export function FoldSummary({ label, size, padded, className }: FoldSummaryProps) {
  return (
    <summary className={cx(disclosureSummary, size && sizes[size], padded && "py-v-2", className)}>
      {label}
      <ChevronDownIcon className={disclosureChevron} />
    </summary>
  );
}
