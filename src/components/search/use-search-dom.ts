import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Variant } from "./search-types";

const none: ReadonlySet<string> = new Set();

export const serverResults = "[data-search-server] [data-search-results]";

/**
 * Closing on blur would hide the panel before a click lands in Safari, which does not focus links
 * on press but the nearest focusable ancestor. Pass a stable onPress.
 */
export function useOutsidePress(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  onPress: () => void,
) {
  useEffect(() => {
    if (!enabled) return;
    const outside = (event: Event) => {
      const box = ref.current;
      const target = event.target as Node | null;
      if (box?.contains(target)) return;
      if (event.type === "focusin" && box && target?.contains(box)) return;
      onPress();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [ref, enabled, onPress]);
}

export function usePageAddress(query: string, variant: Variant) {
  useEffect(() => {
    if (variant !== "page") return;
    const url = new URL(window.location.href);
    const term = query.trim();
    if (term !== (url.searchParams.get("q") ?? "")) url.searchParams.delete("page");
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [query, variant]);
}

export function useServerHandoff(
  variant: Variant,
  replaces: boolean,
): { shown: boolean; hits: ReadonlySet<string> } {
  const [shown, setShown] = useState(false);
  const hits = useRef<ReadonlySet<string>>(none);

  useEffect(() => {
    if (variant !== "page") return;
    const server = document.querySelector(serverResults);
    hits.current = new Set(
      Array.from(server?.querySelectorAll("[data-search-hit] > a") ?? [], (a) =>
        a.getAttribute("href"),
      ).filter((href): href is string => href !== null),
    );
    setShown(server !== null);
  }, [variant]);

  useLayoutEffect(() => {
    if (!shown || !replaces) return;
    document.querySelector(serverResults)?.remove();
    setShown(false);
  }, [shown, replaces]);

  return { shown, hits: shown ? hits.current : none };
}
