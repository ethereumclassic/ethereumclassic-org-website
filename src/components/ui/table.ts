import type { AvatarImage, Hooks, IconImage } from "./primitives";

export interface Column {
  key: string;
  label: string;
  numeric?: boolean;
  center?: boolean;
  nowrap?: boolean;
  bars?: boolean;
  class?: string;
}

export interface TableFilter {
  key: string;
  label: string;
  total: number;
  values: { value: string; label: string; count: number }[];
}

export type Cell =
  | string
  | number
  | null
  | undefined
  | {
      text: string;
      hooks?: Hooks;
      href?: string;
      mono?: boolean;
      external?: boolean;
      links?: readonly { text: string; href: string; label?: string }[];
      badge?: string;
      check?: boolean;
      icon?: { image?: IconImage; monogram?: string; background?: "auto" | "light" | "dark" };
      bar?: number;
      avatar?: { image?: AvatarImage; monogram: string };
    };

export const tableCell =
  "cell-rule in-data-popular:border-t-accent-line in-data-popular:bg-linear-to-r in-data-popular:from-accent-wash in-data-popular:to-accent-wash";

export const tableHead = "cell-head";

export const tableNumeric = "text-end font-mono text-small whitespace-nowrap tabular-nums";

export const tableTotalRows =
  "[&_tbody_tr:last-child_td]:border-t-strong [&_tbody_tr:last-child_td]:border-t-line-strong [&_tbody_tr:last-child_td]:font-semibold [&_tbody_tr:last-child_td]:text-head";
