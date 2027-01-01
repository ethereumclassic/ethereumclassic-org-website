import { ui } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import type { IconBackground } from "../../../schemas/fields";
import { imageOf } from "../entity-image";
import type { InfoboxProps } from "../infobox";
import type { LinkData } from "../project-card";
import {
  Box,
  CommonRows,
  Group,
  iconPicture,
  LifecycleRow,
  LinkRows,
  RelationRows,
  Row,
} from "./shared";

interface OrgData {
  icon?: unknown;
  iconBackground?: IconBackground;
  founded?: string;
  lifecycle?: { status: string; since?: string };
  links?: LinkData[];
}

export function OrgInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as OrgData;
  return (
    <Box props={props} {...iconPicture(props.title, imageOf(d.icon), d.iconBackground)}>
      <Group name="identity" label={w.groups.identity}>
        <Row name="founded" label={t.infobox.founded}>
          {d.founded ? <time dateTime={d.founded}>{d.founded}</time> : null}
        </Row>
        <LifecycleRow t={t} lifecycle={d.lifecycle} note={false} />
        <RelationRows
          locale={props.locale}
          t={t}
          relations={props.relations}
          names={["maintains", "authored"]}
          countOnly={["authored"]}
        />
        <CommonRows props={props} />
      </Group>
      <Group name="links">
        <Row name="links" label={t.infobox.links}>
          <LinkRows links={d.links} t={t} />
        </Row>
      </Group>
    </Box>
  );
}

OrgInfobox.fields = ["icon", "iconBackground", "founded", "lifecycle", "links"];

OrgInfobox.relations = ["maintains"];
