import type { ComponentType, ElementType, ReactNode } from "react";
import type { Collected } from "./collect";
import { groupHits, type HitGroup, type SearchGroup, type SearchHit } from "./search-model";

export interface SearchStrings {
  label: string;
  placeholder: string;
  submit: string;
  shortcut: string;
  close: string;
  loading: string;
  noResults: string;
  emptyHint: string;
  duckDuckGo: string;
  countOne: string;
  countMany: string;
  countShown: string;
  more: string;
  tabAll: string;
  tabs: string;
  all: string;
  keys: { move: string; open: string; close: string };
  unavailable: string;
  explorer: { text: string; link: string; others: string };
  groups: Record<SearchGroup, string>;
  types: Record<string, string>;
}

export type Variant = "header" | "page";

export type State =
  | { status: "idle" }
  | { status: "loading"; query: string }
  | {
      status: "done";
      query: string;
      total: number;
      hits: SearchHit[];
      groups: HitGroup[];
      read: number;
      more?: boolean;
    }
  | { status: "error"; query: string };

export const doneState = (query: string, collected: Collected): State => ({
  status: "done",
  query,
  ...collected,
  groups: groupHits(collected.hits),
});

export interface ResultsMotion {
  Presence: ComponentType<{ children?: ReactNode }>;
  Panel: ElementType;
  Group: ElementType;
  Item: ElementType;
  panel: Record<string, unknown>;
  group: Record<string, unknown>;
  item: (url: string) => Record<string, unknown>;
}

export interface ResultsProps {
  variant: Variant;
  state: State;
  chain: boolean;
  term: string;
  searchUrl: string;
  explorers: string;
  strings: SearchStrings;
  onMore?: () => void;
  moreHref?: string | null;
  motion?: ResultsMotion;
}
