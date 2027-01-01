import { AnimatePresence, LazyMotion, m, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useMemo, useRef } from "react";
import type { ResultsMotion } from "./search-types";

const loadFeatures = () => import("./search-motion-features").then((mod) => mod.default);

const enter = 0.15;
const step = 0.02;
const steps = 4;
const leave = 0.1;

const hidden = { opacity: 0, y: 6 };
const shown = { opacity: 1, y: 0 };
const gone = { opacity: 0, transition: { duration: leave } };

export function MotionScope({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}

export function useResultsMotion(
  urls: readonly string[],
  onScreen: ReadonlySet<string>,
): ResultsMotion | undefined {
  const reduced = useReducedMotion();
  const drawn = useRef<ReadonlySet<string>>(new Set());
  const key = urls.join("\n");
  useEffect(() => {
    drawn.current = new Set(key ? key.split("\n") : []);
  }, [key]);
  return useMemo(() => {
    if (reduced) return undefined;
    const order = new Map<string, number>();
    for (const url of key ? key.split("\n") : []) {
      if (!drawn.current.has(url)) order.set(url, order.size);
    }
    return {
      Presence: AnimatePresence,
      Panel: m.div,
      Group: m.section,
      Item: m.li,
      panel: { layoutScroll: true },
      group: {
        layout: "position",
        initial: onScreen.size > 0 ? false : { opacity: 0 },
        animate: { opacity: 1 },
        exit: gone,
        transition: { duration: enter },
      },
      item: (url: string) => ({
        layout: "position",
        initial: onScreen.has(url) ? false : hidden,
        animate: shown,
        exit: gone,
        transition: {
          duration: enter,
          delay: Math.min(order.get(url) ?? 0, steps) * step,
          layout: { duration: enter },
        },
      }),
    };
  }, [key, reduced, onScreen]);
}
