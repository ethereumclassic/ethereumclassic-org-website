import { Fragment } from "react";
import { type Ui, ui } from "../../../i18n/ui";
import type { Query } from "../../../schemas/query";
import type { InfoboxProps } from "../infobox";
import { queryWords } from "../query-words";
import { Box, CommonRows, Group, Ref, RelationRows, Row } from "./shared";

interface HubData {
  sections?: { title: string; query: Query }[];
  featured?: string[];
}

function QueryWords({ t, query, refs }: { t: Ui; query: Query; refs: InfoboxProps["refs"] }) {
  return (
    <>
      {queryWords(t, query).map((part, i) =>
        "ref" in part ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts never reorder.
          <Ref key={i} id={part.ref} refs={refs} />
        ) : (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts never reorder.
          <Fragment key={i}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}
export function HubInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const d = props.data as HubData;
  return (
    <Box props={props}>
      <Group name="identity">
        <Row name="sections" label={t.infobox.sections}>
          {d.sections && d.sections.length > 0 ? (
            <ul>
              {d.sections.map((s) => (
                <li key={s.title}>
                  {s.title}: <QueryWords t={t} query={s.query} refs={props.refs} />
                </li>
              ))}
            </ul>
          ) : null}
        </Row>
        <Row name="featured" label={t.infobox.featured}>
          {d.featured && d.featured.length > 0
            ? t.infobox.count(d.featured.length, ...t.infobox.entriesUnit)
            : null}
        </Row>
        <RelationRows
          t={t}
          relations={props.relations}
          names={["hasPart"]}
          countOnly={["hasPart"]}
        />
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

HubInfobox.fields = ["sections", "featured"];
