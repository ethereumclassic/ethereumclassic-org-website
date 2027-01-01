import { ui } from "../../../i18n/ui";
import { ItemLink } from "../ItemLink";
import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group, Row } from "./shared";

export function DisambiguationInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const targets = ((props.data.targets as string[] | undefined) ?? []).map((id) => ({
    id,
    item: props.refs[id],
  }));
  const types = t.types as Record<string, [string, string]>;
  return (
    <Box props={props}>
      <Group name="identity">
        <Row name="targets" label={t.infobox.targets}>
          {targets.length > 0 ? (
            <ul>
              {targets.map(({ id, item }) => (
                <li key={id}>
                  {item ? <ItemLink item={item} /> : id}
                  {item ? <small> ({types[item.kind]?.[0] ?? item.kind})</small> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </Row>
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

DisambiguationInfobox.fields = ["targets"];
