import { ui } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import type { IconBackground } from "../../../schemas/fields";
import { rpcArchive } from "../../data/rpc-providers";
import { fitImage } from "../../ui/primitives";
import { imageOf } from "../entity-image";
import type { InfoboxProps } from "../infobox";
import { isApp, type LinkData, mainLink } from "../project-card";
import { BlockRows, blockOrder, CategoryBlock } from "./project-blocks";
import { Checklist, type ProjectTrust, Trust } from "./project-trust";
import {
  Box,
  CommonRows,
  External,
  Group,
  iconPicture,
  LifecycleRow,
  LinkRows,
  RelationRows,
  Row,
  Values,
} from "./shared";

interface ProjectData {
  icon?: unknown;
  iconBackground?: IconBackground;
  images?: unknown[];
  color?: string;
  categories: string[];
  links?: LinkData[];
  platforms?: string[];
  trust?: ProjectTrust;
  lifecycle?: { status: string; since?: string };
  added?: string;
  reviewed?: string;
  latestRelease?: { tag: string; date?: string; url?: string };
  [block: string]: unknown;
}

const withArchive = (block: Record<string, unknown>) => ({ ...block, archive: rpcArchive(block) });

const relations = [
  "maintainedBy",
  "implements",
  "forkOf",
  "forkedInto",
  "supersedes",
  "supersededBy",
] as const;

export function ProjectInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as ProjectData;
  const images = (d.images ?? []).map(imageOf).filter((i) => i !== undefined);
  const icon = imageOf(d.icon);
  const client =
    d.client && typeof d.client === "object" ? (d.client as Record<string, unknown>) : {};
  const app = isApp(d.categories);
  const listed = new Set(
    blockOrder.flatMap((name) => {
      const endpoints = (d[name] as { endpoints?: { url: string }[] } | undefined)?.endpoints;
      return Array.isArray(endpoints) ? endpoints.map((e) => e.url) : [];
    }),
  );
  const links = d.links?.filter((l) => !listed.has(l.url));
  const trustGroup = (
    <Group name="trust" label={w.app.checklist}>
      <Row name="trust" label={t.infobox.trust}>
        {app ? (
          <Checklist trust={d.trust} t={t} locale={props.locale} />
        ) : d.trust ? (
          <Trust trust={d.trust} t={t} locale={props.locale} />
        ) : null}
      </Row>
    </Group>
  );
  return (
    <Box props={props} {...iconPicture(props.title, icon, d.iconBackground)}>
      {app ? trustGroup : null}
      <Group name="identity" label={w.groups.identity}>
        <Row name="categories" label={t.infobox.categories}>
          <Values t={t} field="category" values={d.categories} />
        </Row>
        <Row name="platforms" label={t.infobox.platforms}>
          <Values t={t} field="platform" values={d.platforms} />
        </Row>
        <LifecycleRow t={t} lifecycle={d.lifecycle} note={false} />
      </Group>
      <Group name="development" label={w.groups.development}>
        <RelationRows locale={props.locale} t={t} relations={props.relations} names={relations} />
        <BlockRows t={t} block={client} refs={props.refs} />
        <Row name="latestRelease" label={t.infobox.latestRelease}>
          {d.latestRelease ? (
            <>
              <span data-release-tag={props.id}>
                {d.latestRelease.url ? (
                  <External href={d.latestRelease.url}>{d.latestRelease.tag}</External>
                ) : (
                  d.latestRelease.tag
                )}
              </span>
              {d.latestRelease.date ? (
                <>
                  {" "}
                  <time data-release-date={props.id} dateTime={d.latestRelease.date}>
                    {d.latestRelease.date}
                  </time>
                </>
              ) : null}
            </>
          ) : null}
        </Row>
      </Group>
      {blockOrder
        .filter((name) => name !== "client")
        .map((name) => {
          const block = d[name];
          return block && typeof block === "object" ? (
            <CategoryBlock
              key={name}
              t={t}
              name={name}
              block={
                name === "rpc"
                  ? withArchive(block as Record<string, unknown>)
                  : (block as Record<string, unknown>)
              }
              refs={props.refs}
            />
          ) : null;
        })}
      <Group name="more" label={w.groups.more}>
        <Row name="added" label={t.infobox.added}>
          {d.added ? <time dateTime={d.added}>{d.added}</time> : null}
        </Row>
        <Row name="images" label={t.infobox.images}>
          {images.length > 0
            ? images.map((image) => (
                <img
                  key={image.src}
                  className="mt-v-2 mb-0 block h-auto w-auto max-w-full"
                  src={image.src}
                  alt=""
                  {...fitImage(image, 160)}
                  loading="lazy"
                />
              ))
            : null}
        </Row>
        <CommonRows props={props} />
      </Group>
      {app ? null : trustGroup}
      <Group name="links">
        <Row name="links" label={t.infobox.links}>
          <LinkRows
            links={links}
            t={t}
            main={d.lifecycle?.status === "retired" ? undefined : mainLink(d.links, d.categories)}
          />
        </Row>
      </Group>
    </Box>
  );
}

ProjectInfobox.fields = [
  "icon",
  "iconBackground",
  "categories",
  "lifecycle",
  "platforms",
  "links",
  "trust",
  ...blockOrder,
  "latestRelease",
  "added",
  "reviewed",
  "color",
  "images",
];

ProjectInfobox.relations = relations;
