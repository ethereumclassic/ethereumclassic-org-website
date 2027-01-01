import { ui } from "../../../i18n/ui";
import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group, Refs, Row } from "./shared";

interface EssayData {
  authors?: string[];
  date?: string;
  legacyUrl?: string;
}

export function EssayInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const d = props.data as EssayData;
  return (
    <Box props={props}>
      <Group name="identity">
        <Row name="authors" label={t.infobox.authors}>
          <Refs ids={d.authors} refs={props.refs} />
        </Row>
        <Row name="date" label={t.infobox.date}>
          {d.date ? <time dateTime={d.date}>{d.date}</time> : null}
        </Row>
        <Row name="legacyUrl" label={t.infobox.legacyUrl}>
          {d.legacyUrl ? <code>{d.legacyUrl}</code> : null}
        </Row>
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

EssayInfobox.fields = ["authors", "date", "legacyUrl"];

EssayInfobox.relations = ["author"];
