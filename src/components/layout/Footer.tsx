// Netlify's open source plan requires a "This site is powered by Netlify" link on the main
// page (https://www.netlify.com/legal/open-source-policy/).

import { Container, cx, Kicker, linkQuiet, Wordmark } from "../ui/primitives";
import { NetlifyMark, SocialIcons, type SocialIconsProps } from "./SocialIcons";

export interface FooterLink {
  href: string;
  label: string;
  hreflang?: string;
  lang?: string;
  current?: boolean;
}

export interface FooterGroup {
  id: string;
  label: string;
  links: FooterLink[];
  row?: boolean;
}

export interface FooterProps {
  home: string;
  siteName: string;
  netlify?: string;
  groups: FooterGroup[];
  social: SocialIconsProps;
  signOff: string;
  disclaimer: string;
  landing?: boolean;
}

export function Footer({
  home,
  siteName,
  netlify = "This site is powered by Netlify",
  groups,
  social,
  signOff,
  disclaimer,
  landing = false,
}: FooterProps) {
  return (
    <footer
      className={cx(
        "border-t border-line text-small text-dim motion-safe:[view-transition-name:site-footer]",
        "bg-alt",
        landing ? "relative z-2 m-0" : "mt-v-16",
      )}
    >
      <Container
        width="page"
        className="grid grid-cols-2 gap-x-8 gap-v-10 pt-v-12 pb-v-14 md:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]"
      >
        <div className="col-span-full flex flex-col items-start gap-v-8 lg:col-span-1 lg:row-span-2 lg:pe-8">
          <Wordmark as="a" href={home} name={siteName} data-footer-brand="" className="text-body" />
          <SocialIcons {...social} />
          <a
            href="https://www.netlify.com"
            rel="noopener"
            data-netlify=""
            className={cx("inline-flex items-center gap-2", linkQuiet)}
          >
            <NetlifyMark className="size-4 flex-none" />
            {netlify}
          </a>
        </div>
        {groups.map((group) => (
          <nav
            key={group.id}
            aria-labelledby={`footer-${group.id}`}
            data-footer-group={group.id}
            className={group.row ? "col-span-full lg:col-span-4 lg:col-start-2" : undefined}
          >
            <Kicker id={`footer-${group.id}`} tone="dim" className="m-0 mb-v-4">
              {group.label}
            </Kicker>
            <ul
              className={cx(
                "m-0 list-none p-0",
                group.row
                  ? "grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-8 gap-v-2.5"
                  : "flex flex-col gap-v-2.5",
              )}
            >
              {group.links.map((link) => (
                <li key={link.href} className="m-0">
                  <a
                    href={link.href}
                    hrefLang={link.hreflang}
                    lang={link.lang}
                    aria-current={link.current ? "page" : undefined}
                    className={linkQuiet}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <Container width="page" className="pb-v-14">
        <div className="flex flex-col items-center gap-v-4 text-center">
          <p className="m-0 font-medium text-copy" data-footer-signoff="">
            {signOff}
          </p>
          <p
            className="m-0 max-w-standard text-balance text-micro text-dim"
            data-footer-disclaimer=""
          >
            {disclaimer}
          </p>
        </div>
      </Container>
    </footer>
  );
}
