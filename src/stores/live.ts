import { atom, onMount } from "nanostores";
import { type LiveDoc, mergeDocs, parseLiveDoc } from "../live/types";

export const POLL_MS = 60_000;
export const LIVE_URL = "/live.json";

export const $live = atom<LiveDoc | undefined>(undefined);

export function seedLive(doc: LiveDoc | undefined) {
  if (!doc) return;
  const current = $live.get();
  const next = current ? mergeDocs(current, doc) : doc;
  if (JSON.stringify(next) !== JSON.stringify(current)) $live.set(next);
}

export async function pollLive(fetcher: typeof fetch = fetch): Promise<void> {
  try {
    const response = await fetcher(LIVE_URL, { headers: { accept: "application/json" } });
    if (!response.ok) return;
    seedLive(parseLiveDoc(await response.json()));
  } catch {
    // Offline or blocked, the islands keep what they show.
  }
}

onMount($live, () => {
  if (typeof window === "undefined") return;
  const tick = () => {
    if (document.visibilityState === "visible") void pollLive();
  };
  tick();
  const timer = setInterval(tick, POLL_MS);
  document.addEventListener("visibilitychange", tick);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", tick);
  };
});
