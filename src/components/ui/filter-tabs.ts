import { currentBelow, cx, focusRingInset, linkNav } from "./primitives";

export const tabRowClass =
  "max-md:scroll-shade m-0 flex list-none gap-4 overflow-x-auto p-0 [scrollbar-width:none]";

export const tabListClass = cx(tabRowClass, "border-b border-line");

export const tabItemClass = "m-0 flex-none";

export const tabClass = cx(
  "block px-1 py-v-2 text-ui whitespace-nowrap",
  linkNav,
  currentBelow,
  focusRingInset,
);

export const tabCountClass = "ms-1.5 font-mono text-meta text-dim";

export const showCurrentTab = `(() => {
  for (const row of document.querySelectorAll("[data-crumb-row], [data-filter-tabs] ul")) {
    const tab = row.querySelector('[aria-current="page"]');
    if (!tab) continue;
    const r = row.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    if (t.left < r.left || t.right > r.right) row.scrollLeft += t.left + t.width / 2 - (r.left + r.width / 2);
  }
})();`;
