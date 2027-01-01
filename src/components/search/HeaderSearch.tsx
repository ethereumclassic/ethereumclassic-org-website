import { type KeyboardEvent, type MouseEvent, useCallback, useEffect, useRef } from "react";
import { cx, glass, IconButton } from "../ui/primitives";
import { ExploreSearch, type ExploreStrings } from "./ExploreSearch";
import { useSlashKey } from "./keys";
import { primePagefind, warmPagefind, warmPagefindWhenIdle } from "./pagefind";
import { SearchIcon } from "./SearchIcon";
import type { SearchStrings } from "./search-types";

export interface HeaderSearchProps {
  action: string;
  explorers: string;
  strings: SearchStrings;
  explore: ExploreStrings;
  overlay?: boolean;
}

function openDialog(el: HTMLDialogElement | null) {
  if (!el || el.open) return;
  primePagefind();
  el.showModal();
  const field = el.querySelector<HTMLInputElement>('input[type="search"]');
  field?.focus();
  field?.select();
}

export function HeaderSearch({
  action,
  explorers,
  strings,
  explore,
  overlay = true,
}: HeaderSearchProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  const onSlash = useCallback((event: globalThis.KeyboardEvent) => {
    if (dialog.current?.open) return;
    event.preventDefault();
    openDialog(dialog.current);
  }, []);
  useSlashKey(overlay, onSlash);
  useEffect(() => (overlay ? warmPagefindWhenIdle() : undefined), [overlay]);

  const onIcon = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!overlay || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    openDialog(dialog.current);
  };

  // Esc in a search field would clear the field first, so the dialog takes it.
  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    dialog.current?.close();
  };

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    if (target === dialog.current || target.hasAttribute("data-search-sheet")) {
      dialog.current?.close();
    }
  };

  const refocusIcon = () =>
    dialog.current?.parentElement
      ?.querySelector<HTMLAnchorElement>(":scope > [data-search-open]")
      ?.focus();

  return (
    <>
      <IconButton
        as="a"
        variant="bare"
        size="md"
        href={action}
        data-search-open=""
        label={strings.submit}
        title={overlay ? strings.shortcut : strings.submit}
        aria-haspopup={overlay ? "dialog" : undefined}
        aria-keyshortcuts={overlay ? "/" : undefined}
        onClick={onIcon}
        onPointerEnter={overlay ? warmPagefind : undefined}
        onFocus={overlay ? warmPagefind : undefined}
      >
        <SearchIcon />
      </IconButton>
      {overlay ? (
        <dialog
          ref={dialog}
          data-search-dialog=""
          aria-label={strings.label}
          onKeyDown={onKeyDown}
          onClose={refocusIcon}
          onClick={onBackdrop}
          className={cx(
            "fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto overscroll-contain border-0 p-0 text-head backdrop:bg-transparent motion-safe:[transition:opacity_180ms_ease-out,display_180ms_allow-discrete,overlay_180ms_allow-discrete] motion-safe:not-open:opacity-0 motion-safe:starting:open:opacity-0 motion-safe:backdrop:[transition:opacity_180ms_ease-out,display_180ms_allow-discrete,overlay_180ms_allow-discrete] motion-safe:not-open:backdrop:opacity-0 motion-safe:starting:open:backdrop:opacity-0",
            glass,
          )}
        >
          <div
            data-search-sheet=""
            className="relative mx-auto w-[min(var(--container-panel),calc(100%-2rem))] pt-v-18 pb-v-12 md:pt-[14vh] motion-safe:[transition:scale_180ms_cubic-bezier(0.2,0,0,1)] motion-safe:[[data-search-dialog]:not([open])_&]:[scale:0.98] motion-safe:starting:[[data-search-dialog][open]_&]:[scale:0.98]"
          >
            <ExploreSearch
              action={action}
              explorers={explorers}
              strings={strings}
              explore={explore}
              typing={false}
            />
          </div>
        </dialog>
      ) : null}
    </>
  );
}
