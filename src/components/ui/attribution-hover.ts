const pinned = new WeakSet<Element>();
const closing = new WeakMap<Element, number>();
const LEAVE_MS = 150;

interface Parts {
  root: Element;
  panel: HTMLElement;
  control: Element;
}

function partsOf(target: EventTarget | null): Parts | undefined {
  const root = target instanceof Element ? target.closest("[data-attribution]") : null;
  const panel = root?.querySelector<HTMLElement>("[data-attribution-list]");
  const control = root?.querySelector("[data-attribution-control]");
  return root && panel && control && "showPopover" in panel ? { root, panel, control } : undefined;
}

function open({ root, panel }: Parts) {
  window.clearTimeout(closing.get(root));
  if (!panel.matches(":popover-open")) panel.showPopover();
}

function close({ root, panel }: Parts, delay: number) {
  if (pinned.has(root)) return;
  window.clearTimeout(closing.get(root));
  closing.set(
    root,
    window.setTimeout(() => {
      if (panel.matches(":popover-open")) panel.hidePopover();
    }, delay),
  );
}

const inside = (parts: Parts, node: EventTarget | null) =>
  node instanceof Node && parts.root.contains(node);

document.addEventListener("pointerover", (event) => {
  const parts = event.pointerType === "mouse" ? partsOf(event.target) : undefined;
  if (parts) open(parts);
});

document.addEventListener("pointerout", (event) => {
  const parts = event.pointerType === "mouse" ? partsOf(event.target) : undefined;
  if (parts && !inside(parts, event.relatedTarget)) close(parts, LEAVE_MS);
});

document.addEventListener("focusin", (event) => {
  const parts = partsOf(event.target);
  if (parts && event.target === parts.control && parts.control.matches(":focus-visible"))
    open(parts);
});

document.addEventListener("focusout", (event) => {
  const parts = partsOf(event.target);
  if (parts && !inside(parts, event.relatedTarget)) close(parts, 0);
});

document.addEventListener("click", (event) => {
  const parts = partsOf(event.target);
  if (!parts || !(event.target instanceof Node) || !parts.control.contains(event.target)) return;
  event.preventDefault();
  if (pinned.has(parts.root)) {
    pinned.delete(parts.root);
    close(parts, 0);
  } else {
    pinned.add(parts.root);
    open(parts);
  }
});

document.addEventListener(
  "toggle",
  (event) => {
    const parts = partsOf(event.target);
    if (parts && (event as ToggleEvent).newState === "closed") pinned.delete(parts.root);
  },
  true,
);
