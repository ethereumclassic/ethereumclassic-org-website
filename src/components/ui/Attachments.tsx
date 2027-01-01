import type { AttachmentProps } from "../../attachments/props";
import { MoreLink } from "./MoreLink";
import {
  cx,
  focusRing,
  Kicker,
  linkTitle,
  Meta,
  rowCover,
  tileClass,
  tileTitle,
} from "./primitives";

export interface AttachmentsProps {
  label: string;
  items: readonly AttachmentProps[];
}

export function Attachments({ label, items }: AttachmentsProps) {
  if (items.length === 0) return null;
  return (
    <section data-attachments="" aria-label={label} className="not-prose mt-v-10">
      <Kicker as="h2" tone="dim" className="m-0 mb-v-3">
        {label}
      </Kicker>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-x-3 gap-v-3 p-0">
        {items.map((item) => (
          <li
            key={item.href}
            data-attachment=""
            className={cx("relative m-0 flex items-start gap-4", tileClass({ pad: "md" }))}
          >
            <img
              src={item.preview.src}
              width={item.preview.width}
              height={item.preview.height}
              alt=""
              loading="lazy"
              decoding="async"
              className="m-0 h-auto w-20 flex-none rounded-xs border border-line"
            />
            <div className="flex min-w-0 flex-1 flex-col self-stretch">
              <a
                data-attachment-title=""
                href={item.href}
                type="application/pdf"
                lang={item.lang}
                hrefLang={item.lang}
                className={cx("line-clamp-3", tileTitle, linkTitle, rowCover, focusRing)}
              >
                {item.title}
              </a>
              <Meta className="mt-stack">
                <span>PDF</span>
                {item.language ? <span lang={item.lang}>{item.language}</span> : null}
                <span>{item.pages}</span>
                <span>{item.size}</span>
              </Meta>
              {item.page ? (
                <MoreLink
                  size="sm"
                  href={item.page.url}
                  data-attachment-page=""
                  className="relative mt-auto self-start pt-v-2"
                >
                  {item.page.label}
                </MoreLink>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
