import { type RefObject, useEffect } from "react";

export interface PlaceholderExamples {
  words: readonly string[];
  still: string;
}

export const typing = { type: 75, erase: 35, hold: 1500, gap: 400 };

export function useTypedPlaceholder(
  ref: RefObject<HTMLInputElement | null>,
  examples: PlaceholderExamples | undefined,
) {
  const still = examples?.still;
  const words = examples?.words.join("\n");
  useEffect(() => {
    const field = ref.current;
    if (!field || still === undefined || !words) return;
    const list = words.split("\n").map((word) => Array.from(word));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let word = 0;
    let shown = 0;
    let erasing = false;

    const tick = () => {
      const chars = list[word] ?? [];
      if (!erasing && shown === chars.length) {
        erasing = true;
        timer = setTimeout(tick, typing.hold);
        return;
      }
      if (erasing && shown === 0) {
        erasing = false;
        word = (word + 1) % list.length;
        timer = setTimeout(tick, typing.gap);
        return;
      }
      shown += erasing ? -1 : 1;
      field.placeholder = chars.slice(0, shown).join("");
      timer = setTimeout(tick, erasing ? typing.erase : typing.type);
    };
    const stop = () => {
      clearTimeout(timer);
      timer = undefined;
      if (shown > 0) word = (word + 1) % list.length;
      shown = 0;
      erasing = false;
      field.placeholder = still;
    };
    const start = () => {
      if (timer !== undefined || reduce.matches) return;
      if (field.value || document.activeElement === field) return;
      field.placeholder = "";
      timer = setTimeout(tick, typing.gap);
    };
    const onInput = () => (field.value ? stop() : start());
    const onMotion = () => (reduce.matches ? stop() : start());

    field.addEventListener("focus", stop);
    field.addEventListener("blur", start);
    field.addEventListener("input", onInput);
    reduce.addEventListener("change", onMotion);
    start();
    return () => {
      field.removeEventListener("focus", stop);
      field.removeEventListener("blur", start);
      field.removeEventListener("input", onInput);
      reduce.removeEventListener("change", onMotion);
      stop();
    };
  }, [ref, still, words]);
}
