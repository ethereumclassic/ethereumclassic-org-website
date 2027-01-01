import { ui } from "../../../i18n/ui";
import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group, RelationRows } from "./shared";

export function ConceptInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const d = props.data as { aliases?: string[]; sameAs?: string[] };
  const hasPart = props.relations.some((g) => g.name === "hasPart" && g.items.length > 0);
  const partOf = props.relations.some((g) => g.name === "partOf" && g.items.length > 0);
  if (!d.aliases?.length && !d.sameAs?.length && !hasPart && !partOf) return null;
  return (
    <Box props={props}>
      <Group name="identity">
        <RelationRows t={t} relations={props.relations} names={["hasPart"]} />
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

ConceptInfobox.fields = [] as string[];

ConceptInfobox.relations = ["hasPart"];
