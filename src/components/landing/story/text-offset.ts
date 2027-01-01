// Sticky positioning ignores translate, so a translated sticky card would not let go in time and
// would run under the marquee. Sticky text moves its inset instead.

export function storySteps(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("[data-story-step]")];
}

export function stepStarts(): number[] {
  const kept = document.querySelector<HTMLElement>("[data-story-section]")?.dataset.storyStarts;
  if (kept) return kept.split(" ").map(Number);
  return storySteps().map((step) => step.getBoundingClientRect().top + scrollY);
}

export function stepText(step: Element): HTMLElement | null {
  return (step.querySelector<HTMLElement>("article, .hero-copy") ??
    step.firstElementChild) as HTMLElement | null;
}

export function setTextOffset(el: HTMLElement, px: number): void {
  el.style.translate = "";
  el.style.top = "";
  el.style.position = "";
  if (!px) {
    delete el.dataset.textOffset;
    return;
  }
  el.dataset.textOffset = String(px);
  const css = getComputedStyle(el);
  if (css.position === "sticky") {
    el.style.top = `${(Number.parseFloat(css.top) || 0) + px}px`;
  } else {
    el.style.translate = `0 ${px}px`;
  }
}

export function setTextPlace(el: HTMLElement, px: number): void {
  el.style.translate = "";
  el.style.position = "relative";
  el.style.top = `${px}px`;
  el.dataset.textOffset = String(px);
}

export function textOffset(el: HTMLElement | null | undefined): number {
  return Number.parseFloat(el?.dataset.textOffset ?? "") || 0;
}
