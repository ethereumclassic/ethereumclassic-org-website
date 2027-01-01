import { ui, valueLabel } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import { imageOf } from "../entity-image";
import type { InfoboxProps } from "../infobox";
import { EcipRefs } from "./EcipInfobox";
import { Box, CommonRows, Group, grouped, Picture, Refs, RelationRows, Row } from "./shared";

interface ForkData {
  chain: string;
  block?: number;
  date?: string;
  ecips?: string[];
  symbol?: string;
  symbolImage?: unknown;
  caption?: string;
  adopts?: string[];
}

export function ForkInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as unknown as ForkData;
  return (
    <Box
      props={props}
      picture={
        <Picture
          name="symbol"
          image={imageOf(d.symbolImage)}
          alt={`${t.infobox.symbol}, ${props.title}`}
          size={96}
        />
      }
    >
      <Group name="activation" label={w.groups.activation}>
        <Row name="block" label={t.infobox.block}>
          {d.block !== undefined ? <data value={d.block}>{grouped(d.block)}</data> : null}
        </Row>
        <Row name="date" label={t.infobox.date}>
          {d.date ? <time dateTime={d.date}>{d.date}</time> : null}
        </Row>
        <Row name="chain" label={t.infobox.chain}>
          {valueLabel(t, "chain", d.chain)}
        </Row>
      </Group>
      <Group name="specification" label={w.groups.specification}>
        <Row name="ecips" label={t.infobox.ecips}>
          <EcipRefs ids={d.ecips} refs={props.refs} />
        </Row>
        <Row name="adopts" label={t.infobox.adopts}>
          <Refs ids={d.adopts} refs={props.refs} />
        </Row>
        <RelationRows
          locale={props.locale}
          t={t}
          relations={props.relations}
          names={["adoptedIn", "forkOf", "forkedInto", "supersedes", "supersededBy"]}
        />
      </Group>
      <Group name="more" label={w.groups.more}>
        <Row name="caption" label={t.infobox.caption}>
          {d.caption}
        </Row>
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

ForkInfobox.fields = [
  "chain",
  "block",
  "date",
  "ecips",
  "symbol",
  "symbolImage",
  "caption",
  "adopts",
];

ForkInfobox.relations = [
  "activates",
  "adopts",
  "adoptedIn",
  "forkOf",
  "forkedInto",
  "supersedes",
  "supersededBy",
];
