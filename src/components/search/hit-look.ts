import type { EntityRowSize } from "../ui/primitives";

export interface HitLook {
  status: string;
  group: string;
  head: string;
  heading: string;
  count: string;
  size: EntityRowSize;
}

export const hitLook = {
  page: {
    status: "m-0 text-small text-dim wrap-anywhere",
    group: "mt-v-10 scroll-mt-18",
    head: "flex items-baseline gap-2.5 pb-v-2",
    heading: "m-0",
    count: "font-mono text-meta text-dim tabular-nums",
    size: "comfortable",
  },
  compact: {
    status: "m-0 px-row-inset pt-v-2 pb-v-0.5 text-meta text-dim wrap-anywhere",
    group: "mt-v-1",
    head: "flex items-center gap-3 px-row-inset pt-v-2 pb-v-1 after:flex-1 after:border-t after:border-line after:content-['']",
    heading: "m-0",
    count: "font-mono text-micro text-dim tabular-nums",
    size: "dense",
  },
} as const satisfies Record<string, HitLook>;
