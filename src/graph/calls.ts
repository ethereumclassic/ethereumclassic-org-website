import type { ContentGraph, GraphNode } from "./index";
import { isListedStatus } from "./status";

export interface CallRecordings {
  media: ReadonlySet<string>;
  days: ReadonlySet<string>;
}

export interface CallRef {
  id: string;
  date?: string;
  recording?: string;
}

export interface VideoRef {
  media?: string;
  date?: string;
  about: readonly string[];
}

export function callRecordings(calls: Iterable<CallRef>): CallRecordings {
  const media = new Set<string>();
  const days = new Set<string>();
  for (const call of calls) {
    if (!call.recording) continue;
    media.add(call.recording);
    if (call.date) days.add(`${call.id} ${call.date}`);
  }
  return { media, days };
}

export function isCallCopy(video: VideoRef, recordings: CallRecordings): boolean {
  if (video.media && recordings.media.has(video.media)) return true;
  return (
    Boolean(video.date) && video.about.some((id) => recordings.days.has(`${id} ${video.date}`))
  );
}

export function callPart(
  titles: Record<string, string>,
): { part: number; ownTitles: Record<string, string> } | undefined {
  const ownTitles: Record<string, string> = {};
  let part: number | undefined;
  for (const [locale, title] of Object.entries(titles)) {
    const match = title.match(/^[^\d:：]*?(\d+)\s*[:：]\s*(\S.*)$/);
    if (!match?.[1] || !match[2]) return undefined;
    part = Number(match[1]);
    ownTitles[locale] = match[2];
  }
  return part === undefined ? undefined : { part, ownTitles };
}

export const isCallNode = (node: GraphNode): boolean =>
  node.kind === "event" && node.subkind === "call" && isListedStatus(node.status);

export function callCopyKeys(graph: ContentGraph): Set<string> {
  const nodes = [...graph.nodes.values()];
  const recordings = callRecordings(nodes.filter(isCallNode));
  const copies = new Set<string>();
  for (const node of nodes) {
    if (node.kind !== "video") continue;
    const about = graph.related(node.key, "about").map((n) => n.id);
    if (isCallCopy({ media: node.media, date: node.date, about }, recordings)) copies.add(node.key);
  }
  return copies;
}
