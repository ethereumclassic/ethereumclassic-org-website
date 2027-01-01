import { fill } from "../i18n/format";
import { type ClientReleases, newerRelease } from "../live/types";
import { releaseParts } from "./clients";

export function showReleases(root: ParentNode, releases: ClientReleases | undefined): void {
  const all = (name: string, id: string) =>
    root.querySelectorAll<HTMLElement>(`[data-release-${name}="${id}"]`);
  const ids = new Set(
    [...root.querySelectorAll<HTMLElement>("[data-release-tag]")].map((e) => e.dataset.releaseTag),
  );
  for (const id of ids) {
    if (!id) continue;
    const live = releases?.clients[id];
    const shown = {
      tag: all("tag", id)[0]?.textContent?.trim() ?? "",
      date: all("date", id)[0]?.textContent?.trim() || undefined,
    };
    const newer = live?.tag === shown.tag && live.file ? live : newerRelease(live, shown);
    if (!newer) continue;
    for (const place of all("tag", id)) {
      const link = place.querySelector("a") ?? place;
      link.textContent = newer.tag;
      if (link instanceof HTMLAnchorElement) link.href = newer.url;
    }
    for (const time of all("date", id)) {
      time.textContent = newer.date;
      if (time instanceof HTMLTimeElement) time.dateTime = newer.date;
    }
    const parts = releaseParts(newer);
    for (const place of all("get", id)) {
      const slots = [...place.querySelectorAll<HTMLElement>("[data-part]")];
      // A live document from before a part was read must not empty the one the page was built
      // with.
      const same = newer.tag === shown.tag;
      for (const slot of slots) {
        const part = parts[slot.dataset.part ?? ""] ?? "";
        if (part || !same) slot.textContent = part;
      }
      const whole = slots.every((slot) => slot.textContent);
      const filled = place.querySelector<HTMLElement>("[data-filled]");
      if (filled) filled.hidden = !whole;
      const note = place.querySelector<HTMLElement>("[data-manual]");
      if (!note) continue;
      note.hidden = whole;
      const link = document.createElement("a");
      link.href = newer.url;
      link.rel = "noopener";
      link.textContent = `${note.dataset.name} ${newer.tag}`;
      note.replaceChildren(fill(note.dataset.words ?? "", { tag: newer.tag }), " ", link);
    }
  }
}
