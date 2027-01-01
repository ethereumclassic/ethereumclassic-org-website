import { useStore } from "@nanostores/react";
import { Fragment, type ReactNode, useEffect, useState } from "react";
import type { LiveDoc } from "../../live/types";
import { $live } from "../../stores/live";

type Part = "pools" | "rpcs";

/** The snapshot until hydration, so the first render matches the build. */
export function useLivePart<K extends Part>(
  part: K,
  snapshot: NonNullable<LiveDoc[K]>,
  newer: (a: LiveDoc[K], b: LiveDoc[K]) => LiveDoc[K],
): NonNullable<LiveDoc[K]> {
  const live = useStore($live);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return (hydrated ? newer(snapshot, live?.[part]) : undefined) ?? snapshot;
}

export function fillNodes(text: string, nodes: Record<string, ReactNode>): ReactNode[] {
  return text.split(/(\{[a-z]+\})/).map((part, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: a fixed sentence
    <Fragment key={i}>{part.startsWith("{") ? (nodes[part.slice(1, -1)] ?? part) : part}</Fragment>
  ));
}
