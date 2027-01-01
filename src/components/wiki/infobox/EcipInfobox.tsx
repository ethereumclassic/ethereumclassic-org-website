import { ui, valueLabel } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import { Chip } from "../../ui/primitives";
import type { InfoboxProps } from "../infobox";
import type { LinkItem } from "../items";
import { Box, CommonRows, External, Group, Joined, RelationRows, Row } from "./shared";

interface EcipData {
  number: number;
  ecipStatus: string;
  ecipType?: string;
  ecipCategory?: string;
  created?: string;
  url?: string;
}

export function EcipRefs({
  ids,
  refs,
}: {
  ids: readonly string[] | undefined;
  refs: Record<string, LinkItem>;
}) {
  return (
    <Joined
      values={ids}
      render={(id) => {
        const item = refs[id];
        const name = /^ecip-\d+$/.test(id) ? id.toUpperCase() : (item?.title ?? id);
        return item ? (
          <a href={item.url} title={item.title} data-stub={item.stub ? "" : undefined}>
            {name}
          </a>
        ) : (
          name
        );
      }}
    />
  );
}

export function ecipTone(status: string): "positive" | "caution" | undefined {
  if (status === "final" || status === "active" || status === "accepted") return "positive";
  if (["withdrawn", "rejected", "replaced", "superseded"].includes(status)) return "caution";
  return undefined;
}

const relations = ["activatedIn", "implementedBy", "supersedes", "supersededBy"] as const;

export function EcipInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as unknown as EcipData;
  const host = d.url ? new URL(d.url).host : undefined;
  return (
    <Box props={props}>
      <Group name="status" label={w.groups.status}>
        <Row name="ecipStatus" label={t.infobox.ecipStatus}>
          <Chip tone={ecipTone(d.ecipStatus)}>{valueLabel(t, "ecipStatus", d.ecipStatus)}</Chip>
        </Row>
        <Row name="ecipType" label={t.infobox.ecipType}>
          {d.ecipType ? valueLabel(t, "ecipType", d.ecipType) : null}
        </Row>
        <Row name="ecipCategory" label={t.infobox.ecipCategory}>
          {d.ecipCategory ? valueLabel(t, "ecipCategory", d.ecipCategory) : null}
        </Row>
        <Row name="created" label={t.infobox.created}>
          {d.created ? <time dateTime={d.created}>{d.created}</time> : null}
        </Row>
      </Group>
      <Group name="specification" label={w.groups.specification}>
        <RelationRows locale={props.locale} t={t} relations={props.relations} names={relations} />
        <CommonRows props={props} />
      </Group>
      <Group name="links">
        <Row name="url" label={t.infobox.specification}>
          {d.url ? (
            <External href={d.url}>
              {t.infobox.readAt} {host}
            </External>
          ) : null}
        </Row>
      </Group>
    </Box>
  );
}

EcipInfobox.fields = ["number", "ecipStatus", "ecipType", "ecipCategory", "created", "url"];

EcipInfobox.relations = relations;
