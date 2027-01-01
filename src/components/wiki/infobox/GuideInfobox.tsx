import { ui, valueLabel } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group, LifecycleRow, Refs, RelationRows, Row, Values } from "./shared";

interface GuideData {
  difficulty?: string;
  platforms?: string[];
  authors?: string[];
  lifecycle?: { status: string; since?: string; note?: string };
}

export function GuideInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as GuideData;
  return (
    <Box props={props}>
      <Group name="identity" label={w.groups.identity}>
        <Row name="difficulty" label={t.infobox.difficulty}>
          {d.difficulty ? valueLabel(t, "difficulty", d.difficulty) : null}
        </Row>
        <Row name="platforms" label={t.infobox.platforms}>
          <Values t={t} field="platform" values={d.platforms} />
        </Row>
        <LifecycleRow t={t} lifecycle={d.lifecycle} />
        <Row name="authors" label={t.infobox.authors}>
          <Refs ids={d.authors} refs={props.refs} />
        </Row>
        <RelationRows locale={props.locale} t={t} relations={props.relations} names={["hasPart"]} />
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

GuideInfobox.fields = ["difficulty", "platforms", "lifecycle", "authors"];

GuideInfobox.relations = ["author", "hasPart"];
