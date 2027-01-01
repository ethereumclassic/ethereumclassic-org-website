import { officialGithub } from "../../graph/organization";
import { landingUi } from "../../i18n/landing";
import { enabledLocales } from "../../i18n/locales";
import { localizePath } from "../../i18n/paths";
import type { Ui } from "../../i18n/ui";
import { DEV_PATH } from "../dev/paths";
import { exploreStrings } from "../search/ExploreSearch";
import type { HeaderSearchProps } from "../search/HeaderSearch";
import { searchStrings } from "../search/strings";
import type { FooterGroup } from "./Footer";
import { fridgeFragment, manifesto } from "./fridge-line";
import type { HeaderLink, HeaderMenu } from "./Header";
import type { LangMenuProps } from "./LangMenu";
import type { SocialIconsProps, SocialItem } from "./SocialIcons";

export interface SiteChromeInput {
  locale: string;
  pathname: string;
  noindex?: boolean;
  section?: "explore" | "news";
  dev?: boolean;
  t: Ui;
}

export interface SiteChrome {
  nav: HeaderLink[];
  languages: LangMenuProps["options"];
  search: Omit<HeaderSearchProps, "overlay">;
  footer: { groups: FooterGroup[]; social: SocialIconsProps };
  menu: HeaderMenu;
}

export function siteChrome({
  locale,
  pathname,
  noindex,
  section,
  dev,
  t,
}: SiteChromeInput): SiteChrome {
  const href = (path: string) => localizePath(path, locale);
  const newsPaths = [href("/blog/"), href("/videos/")];
  const inNews = newsPaths.some((path) => pathname.startsWith(path));
  const nav: HeaderLink[] = [
    {
      href: href("/explore/"),
      label: t.nav.explore,
      section: section === "explore" && !inNews,
    },
    {
      href: href("/news/"),
      label: t.nav.news,
      match: newsPaths,
      section: section === "news",
    },
    { href: href("/stats/"), label: t.footer.stats },
  ];
  const languages = enabledLocales.map((l) => ({
    code: l.code,
    name: l.name,
    hreflang: l.hreflang,
    href: localizePath(noindex ? "/" : pathname, l.code),
  }));
  const search = {
    action: href("/search/"),
    explorers: href("/explorers/"),
    strings: searchStrings(t),
    explore: exploreStrings(landingUi(locale)),
  };
  const channels = href("/channels/");
  const social = {
    label: t.footer.social.label,
    items: [
      { network: "discord", name: t.footer.social.discord, href: `${channels}#discord` },
      { network: "telegram", name: t.footer.social.telegram, href: `${channels}#telegram` },
      { network: "x", name: t.footer.social.x, href: `${channels}#twitter` },
      { network: "reddit", name: t.footer.social.reddit, href: `${channels}#reddit` },
      { network: "github", name: t.footer.social.github, href: officialGithub },
    ] satisfies SocialItem[],
  };
  const use: FooterGroup = {
    id: "use",
    label: t.footer.groups.use,
    links: [
      { href: href("/wallets/"), label: t.footer.wallets },
      { href: href("/exchanges/"), label: t.footer.exchanges },
      { href: href("/clients/"), label: t.footer.clients },
      { href: href("/rpc-endpoints/"), label: t.footer.rpc },
      { href: href("/mining/"), label: t.footer.mining },
    ],
  };
  const groups: FooterGroup[] = [
    {
      id: "learn",
      label: t.footer.groups.learn,
      links: [
        { href: href("/explore/"), label: t.nav.explore },
        { href: href("/faqs/"), label: t.types.faq[1] },
        { href: href("/news/"), label: t.nav.news },
        { href: href("/news/blog/"), label: t.footer.blog },
        { href: href("/news/videos/"), label: t.footer.videos },
      ],
    },
    use,
    {
      id: "site",
      label: t.footer.groups.site,
      links: [
        { href: href("/about/"), label: t.footer.about },
        { href: href("/brand/"), label: t.footer.brand },
        { href: href("/people/contributors/"), label: t.footer.contributors },
        { href: href("/stats/"), label: t.footer.stats },
        { href: href("/legal/"), label: t.footer.legal },
      ],
    },
    {
      id: "machine",
      label: t.footer.groups.machine,
      links: [
        { href: href("/sitemap/"), label: t.footer.sitemap },
        { href: href("/feeds/"), label: t.footer.rss },
        { href: "/llms.txt", label: t.footer.llms },
        {
          href: `${href(`/blog/${manifesto}/`)}${fridgeFragment(locale)}`,
          label: t.footer.refrigerator,
        },
        ...(dev ? [{ href: DEV_PATH, label: "Dev" }] : []),
      ],
    },
    {
      id: "language",
      label: t.footer.groups.language,
      row: true,
      links: languages.map((l) => ({
        href: l.href,
        label: l.name,
        hreflang: l.hreflang,
        lang: l.hreflang,
        current: l.code === locale,
      })),
    },
  ];
  const menu: HeaderMenu = {
    open: t.menu.open,
    close: t.menu.close,
    more: { label: use.label, links: use.links },
    languages: {
      label: t.language,
      links: languages.map((l) => ({
        href: l.href,
        label: l.name,
        hreflang: l.hreflang,
        current: l.code === locale,
      })),
    },
  };
  return {
    nav,
    languages,
    search,
    footer: {
      groups,
      social,
    },
    menu,
  };
}
