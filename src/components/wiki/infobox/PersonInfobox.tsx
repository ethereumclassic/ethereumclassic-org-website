import { ui } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import type { Role } from "../../../schemas/roles";
import { imageOf } from "../entity-image";
import type { InfoboxProps } from "../infobox";
import type { LinkData } from "../project-card";
import { RoleRows } from "./RoleRows";
import {
  Box,
  CommonRows,
  External,
  Group,
  Joined,
  LinkRows,
  Picture,
  RelationRows,
  Row,
} from "./shared";

interface PersonData {
  avatar?: unknown;
  identities?: { github?: string[]; names?: string[] };
  links?: LinkData[];
  roles?: Role[];
}

export function PersonInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as PersonData;
  return (
    <Box
      props={props}
      picture={<Picture name="avatar" image={imageOf(d.avatar)} alt={props.title} size={240} />}
    >
      <Group name="identity" label={w.groups.identity}>
        <RelationRows
          locale={props.locale}
          t={t}
          relations={props.relations}
          names={["maintains", "authored"]}
          countOnly={["authored"]}
        />
        <Row name="github" label={t.infobox.github}>
          <Joined
            values={d.identities?.github}
            render={(login) => (
              <External href={`https://github.com/${encodeURIComponent(login)}`}>{login}</External>
            )}
          />
        </Row>
        <Row name="roles" label={t.infobox.roles}>
          <RoleRows values={d.roles} refs={props.refs} t={t} w={w} />
        </Row>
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

PersonInfobox.fields = ["avatar", "identities", "links", "roles"];

PersonInfobox.relations = ["maintains"];
