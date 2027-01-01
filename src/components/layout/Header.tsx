import type { ReactNode } from "react";
import { CloseIcon, MenuIcon } from "../ui/Icons";
import {
  currentBelow,
  currentStart,
  cx,
  glassBar,
  IconButton,
  Kicker,
  linkNav,
  linkQuiet,
  Wordmark,
} from "../ui/primitives";

export interface HeaderLink {
  href: string;
  label: string;
  match?: string[];
  section?: boolean;
}

export interface HeaderProps {
  home: string;
  siteName: string;
  links: HeaderLink[];
  current?: string;
  tools?: ReactNode;
  navLabel?: string;
  landing?: boolean;
  menu?: HeaderMenu;
  menuTools?: ReactNode;
}

export interface HeaderMenu {
  open: string;
  close: string;
  more?: { label: string; links: { href: string; label: string }[] };
  languages?: {
    label: string;
    links: { href: string; label: string; hreflang: string; current?: boolean }[];
  };
}

const menuId = "site-menu";

function currentness(link: HeaderLink, current?: string): "page" | "true" | undefined {
  if (!current) return undefined;
  if (current === link.href) return "page";
  if (link.section) return "true";
  return [link.href, ...(link.match ?? [])].some((prefix) => current.startsWith(prefix))
    ? "true"
    : undefined;
}

export function Header({
  home,
  siteName,
  links,
  current,
  tools,
  navLabel = "Main",
  landing = false,
  menu,
  menuTools,
}: HeaderProps) {
  return (
    <header
      data-site-header=""
      className={cx(
        "group/header top-0 z-header flex h-header items-stretch border-b border-line motion-safe:[view-transition-name:site-header]",
        glassBar,
        landing
          ? "fixed inset-x-0 px-gutter transition-[background-color,border-color] duration-350 data-[clear]:border-transparent data-[clear]:bg-transparent data-[clear]:backdrop-blur-none motion-reduce:transition-none"
          : "sticky px-edge",
      )}
    >
      <div
        data-header-bar=""
        className={cx(
          "flex min-w-0 flex-1 items-center gap-4 max-xs:gap-2 motion-safe:[view-transition-name:site-header-bar]",
          landing && "mx-auto max-w-ultra",
        )}
      >
        <nav
          aria-label={navLabel}
          className="flex min-w-0 flex-1 items-center gap-5 self-stretch max-xs:gap-4"
        >
          <Wordmark
            as="a"
            href={home}
            name={siteName}
            data-site-name=""
            className={
              landing
                ? "text-essay transition-[opacity,translate] duration-350 group-data-[clear]/header:pointer-events-none group-data-[clear]/header:-translate-y-2.5 group-data-[clear]/header:opacity-0 motion-reduce:transition-none"
                : "text-body"
            }
          />
          <ul
            className={cx(
              "m-0 ms-auto flex list-none gap-5 self-stretch p-0 max-xs:gap-4",
              menu && "max-md:hidden",
              landing && "max-md:gap-4 max-md:group-data-[clear]/header:invisible",
            )}
          >
            {links.map((link) => (
              <li key={link.href} className="m-0 flex">
                <a
                  href={link.href}
                  aria-current={currentness(link, current)}
                  className={cx(
                    "-mb-hairline flex items-center pt-hairline font-medium whitespace-nowrap",
                    linkNav,
                    currentBelow,
                    landing ? "text-small" : "text-ui",
                  )}
                >
                  <span className="leading-none [text-box:trim-both_cap_alphabetic]">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {tools ? (
          <div
            data-header-tools=""
            className={cx(
              "-me-2 ms-3.5 flex flex-none items-center gap-0.5 motion-safe:[view-transition-name:site-tools]",
              menu &&
                "max-md:ms-auto max-md:[&_[data-theme-toggle]]:hidden max-md:[&>:not(astro-island,[data-menu-open])]:hidden",
            )}
          >
            {tools}
            {menu && (
              <IconButton
                variant="bare"
                size="md"
                popoverTarget={menuId}
                label={menu.open}
                title={menu.open}
                data-menu-open=""
                className="md:hidden"
              >
                <MenuIcon weight="tool" size="glyph" />
              </IconButton>
            )}
          </div>
        ) : null}
      </div>
      {menu && (
        <MenuOverlay
          menu={menu}
          home={home}
          siteName={siteName}
          links={links}
          current={current}
          navLabel={navLabel}
          tools={menuTools}
        />
      )}
    </header>
  );
}

function MenuOverlay({
  menu,
  home,
  siteName,
  links,
  current,
  navLabel,
  tools,
}: {
  menu: HeaderMenu;
  home: string;
  siteName: string;
  links: HeaderLink[];
  current?: string;
  navLabel: string;
  tools?: ReactNode;
}) {
  return (
    <div
      id={menuId}
      popover="auto"
      data-site-menu=""
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-ink p-0 text-copy opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none md:hidden"
    >
      <div className="flex min-h-full flex-col px-gutter pb-v-10">
        <div className="flex h-header flex-none items-center justify-between gap-4 border-b border-line">
          <Wordmark as="a" href={home} name={siteName} className="text-body" />
          <IconButton
            variant="bare"
            size="md"
            popoverTarget={menuId}
            popoverTargetAction="hide"
            label={menu.close}
            title={menu.close}
            data-menu-close=""
            className="-me-2"
          >
            <CloseIcon weight="tool" size="glyph" />
          </IconButton>
        </div>
        <nav aria-label={navLabel} className="pt-v-8">
          <ul className="m-0 flex list-none flex-col gap-v-1 p-0">
            {links.map((link) => (
              <li key={link.href} className="m-0">
                <a
                  href={link.href}
                  aria-current={currentness(link, current)}
                  className={cx(
                    "block py-v-1 ps-3 font-serif text-[2.75rem]/[1.15] font-light tracking-display",
                    linkNav,
                    currentStart,
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {menu.more && (
          <section className="mt-v-10 border-t border-line pt-v-6">
            <Kicker as="h2" tone="dim" className="m-0 mb-v-3">
              {menu.more.label}
            </Kicker>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-v-1 p-0">
              {menu.more.links.map((link) => (
                <li key={link.href} className="m-0">
                  <a
                    href={link.href}
                    aria-current={current === link.href ? "page" : undefined}
                    className={cx("block py-v-1.5 text-dek", linkQuiet)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-v-3 border-t border-line pt-v-5">
          {tools}
          {menu.languages && (
            <ul
              aria-label={menu.languages.label}
              className="m-0 flex list-none flex-wrap gap-x-4 gap-v-1 p-0 text-ui"
            >
              {menu.languages.links.map((l) => (
                <li key={l.href} className="m-0">
                  <a
                    href={l.href}
                    hrefLang={l.hreflang}
                    lang={l.hreflang}
                    aria-current={l.current ? "true" : undefined}
                    className={linkNav}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
