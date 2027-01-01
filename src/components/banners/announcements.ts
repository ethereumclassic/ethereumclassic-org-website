import { localizePath } from "../../i18n/paths";
import { uiWiki } from "../../i18n/ui-wiki";

interface AnnouncementEntry {
  id: string;
  href: string;
  label: string;
  short: string;
  mark: string;
  on: readonly string[];
}

const announcements: readonly AnnouncementEntry[] = [
  {
    id: "pqai",
    href: "/pqai/",
    label: "PQAI ETC",
    short: "PQAI",
    mark: "/pqetc-mark-black.svg",
    on: ["hero", "clients", "wasp", "stinger"],
  },
];

export interface AnnouncementProps extends Omit<AnnouncementEntry, "on"> {
  message: string;
  shortMessage: string;
}

export function announcementsOn(place: string, locale: string): AnnouncementProps[] {
  const words = uiWiki(locale).banners as Record<string, { full: string; short: string }>;
  return announcements
    .filter((a) => a.on.includes(place))
    .map(({ on: _on, ...a }) => {
      const message = words[a.id];
      if (!message)
        throw new Error(`announcement ${a.id} has no words under banners in ui-wiki.ts`);
      return {
        ...a,
        href: localizePath(a.href, locale),
        message: message.full,
        shortMessage: message.short,
      };
    });
}
