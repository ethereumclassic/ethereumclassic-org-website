import { Children, isValidElement, type ReactNode } from "react";
import { fill } from "../../../i18n/format";
import { capitalise, type Ui, ui, valueLabel } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import { hostOf } from "../../../links/host";
import type { IconBackground } from "../../../schemas/fields";
import {
  cx,
  FoldSummary,
  fitImage,
  type IconImage,
  Kicker,
  Panel,
  plateClass,
} from "../../ui/primitives";
import { imageOf } from "../entity-image";
import { ItemLink } from "../ItemLink";
import type { InfoboxProps } from "../infobox";
import type { LinkItem, RelationGroupProps } from "../items";
import { type LinkData, monogram } from "../project-card";

export const infoboxCut = 3;

export function Picture({
  image,
  alt,
  size,
  name,
  background,
}: {
  image: IconImage | undefined;
  alt: string;
  size: number;
  name: string;
  background?: IconBackground;
}) {
  if (!image) return null;
  return (
    <figure
      data-picture={name}
      className={cx("mx-0 mt-0 mb-v-4 flex", name === "image" ? besideImage : beside)}
    >
      {name === "image" ? (
        <img
          className="h-auto w-full max-w-full rounded-sm object-contain"
          src={image.src}
          alt={alt}
          {...fitImage(image, size)}
          loading="lazy"
        />
      ) : name === "avatar" ? (
        <img
          className="aspect-square h-auto w-24 rounded-md object-cover rail:w-full"
          src={image.src}
          alt={alt}
          {...fitImage(image, size)}
          loading="lazy"
        />
      ) : name === "symbol" ? (
        // The file's lines are currentColor, which an <img> draws black, so the file is used
        // as the mask of a green square.
        <span
          role="img"
          aria-label={alt}
          data-symbol={image.src}
          className={cx(
            iconSquare,
            "aspect-square bg-accent mask-contain mask-center mask-no-repeat",
          )}
          style={{ maskImage: `url("${image.src}")`, WebkitMaskImage: `url("${image.src}")` }}
        />
      ) : (
        <span
          data-icon-plate={background && background !== "auto" ? background : undefined}
          className={cx(
            iconSquare,
            background && background !== "auto" && cx("px-4 py-v-4", plateClass[background]),
          )}
        >
          <img
            className="h-auto w-full object-contain"
            src={image.src}
            alt={alt}
            {...fitImage(image, size)}
            loading="lazy"
          />
        </span>
      )}
    </figure>
  );
}

const beside = "max-rail:float-start max-rail:me-4 max-rail:mb-v-2";
const besideImage = cx(beside, "max-rail:w-1/3");
const rowColumns =
  "max-rail:grid max-rail:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] max-rail:gap-x-4 max-rail:[&>div:only-child]:col-span-full max-xs:[&>div:last-child:nth-child(odd)]:col-span-full";

const afterChecklist =
  "[[data-infobox-group=trust]:has(dd)+&]:mt-v-3 [[data-infobox-group=trust]:has(dd)+&]:border-t [[data-infobox-group=trust]:has(dd)+&]:pt-v-3";

const iconSquare = "grid w-24 place-items-center overflow-hidden rounded-md rail:w-full";

export function iconPicture(
  title: string,
  icon: IconImage | undefined,
  background: IconBackground | undefined,
): { picture?: ReactNode; monogram?: string } {
  return {
    monogram: icon ? undefined : monogram(title),
    picture: icon ? (
      <Picture name="icon" image={icon} alt={title} size={240} background={background} />
    ) : undefined,
  };
}

const listProps = ["values", "ids", "links"] as const;

function isBlank(node: ReactNode): boolean {
  if (node === null || node === undefined || node === false || node === "") return true;
  if (Array.isArray(node)) return Children.toArray(node).every((child) => isBlank(child));
  if (isValidElement(node)) {
    const props = node.props as Record<string, unknown>;
    const list = listProps.find((key) => key in props);
    if (list) {
      const value = props[list];
      if (!Array.isArray(value)) return true;
      const main = (props.main as { url?: string } | undefined)?.url;
      return value.every((item) => main !== undefined && (item as { url?: string }).url === main);
    }
  }
  return false;
}

export function Row({
  name,
  label,
  children,
}: {
  name: string;
  label: string;
  children?: ReactNode;
}) {
  if (isBlank(children)) return null;
  return (
    <div data-field={name}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function Group({
  name,
  label,
  children,
}: {
  name: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <div
      data-infobox-group={name}
      data-infobox-label={label}
      className={cx(
        "not-has-[dd]:hidden",
        "border-line",
        name === "trust"
          ? "[[data-infobox-group]+&]:mt-v-3 [[data-infobox-group]+&]:border-t [[data-infobox-group]+&]:pt-v-3"
          : afterChecklist,
      )}
    >
      {label && name === "trust" ? (
        <Kicker tone="dim" data-infobox-kicker="" className="mt-0 mb-v-2">
          {label}
        </Kicker>
      ) : null}
      <dl
        className={cx(
          "m-0 *:py-line-y-sm",
          name !== "trust" && rowColumns,
          "max-rail:[[data-infobox]:has(>[data-infobox-more]:not([open]))>[data-infobox-group]:first-of-type_&>div:nth-of-type(n+5)]:hidden",
          "[&_dd]:m-0 [&_dd]:text-head [&_dd_[data-chip]]:mt-v-0.5",
          "[&_dd_li]:m-0 [&_dd_ul]:m-0 [&_dd_ul]:list-none [&_dd_ul]:p-0",
          "[&_:is(time,data)]:font-mono [&_:is(time,data)]:text-[0.95em]",
          "[&_a[rel~=noopener]]:arrow-after",
          name === "trust"
            ? "[&_dt]:hidden"
            : "[&_dt]:font-normal [&_dt]:text-kicker/normal [&_dt]:text-dim",
        )}
      >
        {children}
      </dl>
    </div>
  );
}

export function Box({
  props,
  picture,
  monogram,
  children,
}: {
  props: InfoboxProps;
  picture?: ReactNode;
  monogram?: string;
  children: ReactNode;
}) {
  const alt = typeof props.data.imageAlt === "string" ? props.data.imageAlt : "";
  const groups = Children.toArray(children).filter((c) => !isBlank(c));
  const [first, ...rest] = groups;
  const image = imageOf(props.data.image);
  return (
    // Search leaves the infobox out because its label and value pairs run together in
    // Pagefind's excerpts. The names reach the index as page aliases.
    <Panel
      as="aside"
      tone="deep"
      padding="md"
      border={false}
      data-infobox={props.type}
      aria-label={props.heading}
      data-pagefind-ignore=""
      text="small"
      className="mt-0 mb-0 max-rail:flow-root rail:mb-v-8"
    >
      {picture ??
        (monogram ? (
          <div
            data-infobox-monogram=""
            aria-hidden="true"
            className={cx(
              iconSquare,
              beside,
              "mb-v-4 aspect-square bg-ink font-serif text-h1 text-accent",
            )}
          >
            {monogram}
          </div>
        ) : null)}
      {image ? <Picture name="image" image={image} alt={alt} size={240} /> : null}
      {first}
      {rest.length > 0 ? (
        // The fold opens itself from the rail breakpoint where ::details-content exists. Older
        // browsers keep the summary so it still opens there.
        <details
          data-infobox-more=""
          className={cx(
            "border-line not-has-[dd]:hidden",
            afterChecklist,
            "rail:supports-[selector(::details-content)]:details-content:contents rail:supports-[selector(::details-content)]:details-content:[content-visibility:visible]",
          )}
        >
          <FoldSummary
            label={ui(props.locale).chrome.allDetails}
            size="small"
            className="mt-v-2 w-full fold-open:mb-v-2 rail:supports-[selector(::details-content)]:hidden"
          />
          {rest}
        </details>
      ) : null}
    </Panel>
  );
}

export function Joined<T>({
  values,
  render,
}: {
  values: readonly T[] | undefined;
  render: (value: T) => ReactNode;
}) {
  if (!values || values.length === 0) return null;
  return (
    <>
      {values.map((value, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: values may repeat
        <span key={i}>
          {i > 0 ? ", " : null}
          {render(value)}
        </span>
      ))}
    </>
  );
}

export function Values({
  t,
  field,
  values,
}: {
  t: Ui;
  field: string;
  values: readonly string[] | undefined;
}) {
  return <Joined values={values} render={(v) => valueLabel(t, field, v)} />;
}

export function External({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a href={href} rel="noopener">
      {children ?? href}
    </a>
  );
}

export function siteName(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function Ref({ id, refs }: { id: string; refs: Record<string, LinkItem> }) {
  const item = refs[id];
  return item ? <ItemLink item={item} /> : <span>{id}</span>;
}

export function Refs({
  ids,
  refs,
}: {
  ids: readonly string[] | undefined;
  refs: Record<string, LinkItem>;
}) {
  return <Joined values={ids} render={(id) => <Ref id={id} refs={refs} />} />;
}

export function RelationRows({
  relations,
  names,
  countOnly = [],
  t,
  locale,
}: {
  relations: RelationGroupProps[];
  names: readonly string[];
  countOnly?: readonly string[];
  t: Ui;
  locale?: string;
}) {
  return (
    <>
      {names.map((name) => {
        const group = relations.find((g) => g.name === name);
        if (!group || group.items.length === 0) return null;
        return (
          <Row key={name} name={`relation-${name}`} label={group.label}>
            {countOnly.includes(name) ? (
              t.infobox.count(group.items.length, ...t.infobox.pagesUnit)
            ) : group.items.length > infoboxCut ? (
              <>
                <Joined
                  values={group.items.slice(0, infoboxCut)}
                  render={(item) => <ItemLink item={item} />}
                />{" "}
                <a
                  href="#relations"
                  data-infobox-and-more=""
                  className="whitespace-nowrap text-dim"
                >
                  {fill(uiWiki(locale ?? "en").andMore, { n: group.items.length - infoboxCut })}
                </a>
              </>
            ) : (
              <Joined values={group.items} render={(item) => <ItemLink item={item} />} />
            )}
          </Row>
        );
      })}
    </>
  );
}

export function LinkRows({
  links,
  t,
  main,
}: {
  links: readonly LinkData[] | undefined;
  t: Ui;
  main?: LinkData;
}) {
  const shown = (links ?? []).filter((link) => link.url !== main?.url);
  if (shown.length === 0) return null;
  const text = (link: LinkData) => link.label ?? capitalise(valueLabel(t, "linkKind", link.kind));
  const taken = new Map<string, number>();
  for (const link of main ? [main, ...shown] : shown)
    taken.set(text(link), (taken.get(text(link)) ?? 0) + 1);
  return (
    <ul>
      {shown.map((link) => {
        const kind = valueLabel(t, "linkKind", link.kind);
        const repeated = (taken.get(text(link)) ?? 0) > 1;
        return (
          <li key={`${link.kind} ${link.url}`} data-link-kind={link.kind} className="py-v-0.5">
            <External href={link.url}>
              {repeated ? (hostOf(link.url) ?? text(link)) : text(link)}
            </External>
            {link.label || repeated ? <small> ({kind})</small> : null}
          </li>
        );
      })}
    </ul>
  );
}

export function CommonRows({ props }: { props: InfoboxProps }) {
  const t = ui(props.locale);
  const data = props.data as {
    aliases?: string[];
    sameAs?: string[];
    order?: number;
    identities?: { names?: string[] };
  };
  const title = props.title.trim().toLowerCase();
  const shown = new Set([title]);
  const aliases = [...(data.identities?.names ?? []), ...(data.aliases ?? [])].filter((a) => {
    const key = a.trim().toLowerCase();
    if (shown.has(key) || key.startsWith(`${title} `)) return false;
    shown.add(key);
    return true;
  });
  const partOf = props.relations.find((g) => g.name === "partOf" && !g.inverse);
  return (
    <>
      <Row name="partOf" label={t.infobox.partOf}>
        {partOf && partOf.items.length > 0 ? (
          <>
            <Joined values={partOf.items} render={(item) => <ItemLink item={item} />} />
            {data.order !== undefined && partOf.items.length === 1 ? `, no. ${data.order}` : null}
          </>
        ) : null}
      </Row>
      <Row name="aliases" label={t.infobox.aliases}>
        <Joined values={aliases} render={(alias) => alias} />
      </Row>
      <Row name="sameAs" label={t.infobox.sameAs}>
        <Joined
          values={data.sameAs}
          render={(url) => <External href={url}>{siteName(url)}</External>}
        />
      </Row>
    </>
  );
}

export function grouped(value: number): string {
  return value.toLocaleString("en-US");
}

export function LifecycleRow({
  t,
  lifecycle,
  note = true,
}: {
  t: Ui;
  lifecycle?: { status: string; since?: string; note?: string };
  note?: boolean;
}) {
  return (
    <Row name="lifecycle" label={t.infobox.lifecycle}>
      {lifecycle
        ? `${valueLabel(t, "lifecycle", lifecycle.status)}${lifecycle.since ? ` ${t.infobox.since} ${lifecycle.since}` : ""}${note && lifecycle.note ? `. ${lifecycle.note}` : ""}`
        : null}
    </Row>
  );
}
