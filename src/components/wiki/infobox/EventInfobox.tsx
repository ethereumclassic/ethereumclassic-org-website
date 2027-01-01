import { ui, valueLabel } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import { providerNames, watchUrl } from "../../../links/video";
import type { InfoboxProps } from "../infobox";
import {
  Box,
  CommonRows,
  External,
  Group,
  grouped,
  Refs,
  RelationRows,
  Row,
  siteName,
} from "./shared";

interface EventData {
  kind: string;
  chain?: string;
  date: string;
  time?: string;
  dateEnd?: string;
  block?: number;
  blockEnd?: number;
  caption?: string;
  series?: string;
  video?: { provider: string; id: string; instance?: string; offset?: number };
  join?: string;
  reorgDepth?: number;
  doubleSpent?: { etc?: number; usd?: number };
  location?: string;
  speakers?: string[];
  managed?: string;
  canonical?: string;
}

export function EventInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as unknown as EventData;
  const video = d.video ? watchUrl(d.video) : undefined;
  const spent = [
    d.doubleSpent?.etc !== undefined ? `${grouped(d.doubleSpent.etc)} ETC` : undefined,
    d.doubleSpent?.usd !== undefined ? `${grouped(d.doubleSpent.usd)} USD` : undefined,
  ].filter(Boolean);
  return (
    <Box props={props}>
      <Group name="when" label={w.groups.when}>
        <Row name="date" label={t.infobox.date}>
          <time dateTime={d.date}>{d.date}</time>
          {d.dateEnd && d.dateEnd !== d.date ? (
            <>
              {` ${t.infobox.to} `}
              <time dateTime={d.dateEnd}>{d.dateEnd}</time>
            </>
          ) : null}
        </Row>
        <Row name="time" label={t.infobox.time}>
          {d.time ? (
            <time dateTime={`${d.date}T${d.time}Z`}>
              {d.time} {t.infobox.utc}
            </time>
          ) : null}
        </Row>
        <Row name="kind" label={t.infobox.kind}>
          {valueLabel(t, "eventKind", d.kind)}
        </Row>
        <Row name="location" label={t.infobox.location}>
          {d.location}
        </Row>
      </Group>
      <Group name="record" label={w.groups.record}>
        <Row name="chain" label={t.infobox.chain}>
          {d.chain ? valueLabel(t, "chain", d.chain) : null}
        </Row>
        <Row name="block" label={d.blockEnd !== undefined ? t.infobox.blocks : t.infobox.block}>
          {d.block !== undefined ? (
            <data value={d.block}>
              {`${grouped(d.block)}${d.blockEnd !== undefined ? ` ${t.infobox.to} ${grouped(d.blockEnd)}` : ""}`}
            </data>
          ) : null}
        </Row>
        <Row name="reorgDepth" label={t.infobox.reorgDepth}>
          {d.reorgDepth !== undefined
            ? t.infobox
                .count(d.reorgDepth, ...t.infobox.blocksUnit)
                .replace(String(d.reorgDepth), grouped(d.reorgDepth))
            : null}
        </Row>
        <Row name="doubleSpent" label={t.infobox.doubleSpent}>
          {spent.length > 0 ? spent.join(", ") : null}
        </Row>
        <Row name="caption" label={t.infobox.caption}>
          {d.caption}
        </Row>
      </Group>
      <Group name="people" label={w.groups.people}>
        <Row name="speakers" label={t.infobox.speakers}>
          {d.speakers?.length ? <Refs ids={d.speakers} refs={props.refs} /> : null}
        </Row>
        <RelationRows
          locale={props.locale}
          t={t}
          relations={props.relations}
          names={["subjectOf"]}
        />
      </Group>
      <Group name="more" label={w.groups.more}>
        <Row name="series" label={t.infobox.series}>
          {d.series ? valueLabel(t, "series", d.series) : null}
        </Row>
        <Row name="managed" label={t.infobox.managed}>
          {d.managed ? (
            <>
              {t.infobox.upstreamFeed} <code>{d.managed}</code>
            </>
          ) : null}
        </Row>
        <CommonRows props={props} />
      </Group>
      <Group name="links">
        <Row name="video" label={t.infobox.video}>
          {d.video && video ? (
            <External href={video}>
              {t.infobox.watchOn} {providerNames[d.video.provider] ?? d.video.provider}
            </External>
          ) : null}
        </Row>
        <Row name="join" label={t.infobox.join}>
          {d.join ? <External href={d.join}>{siteName(d.join)}</External> : null}
        </Row>
        <Row name="canonical" label={t.infobox.canonical}>
          {d.canonical ? <External href={d.canonical} /> : null}
        </Row>
      </Group>
    </Box>
  );
}

EventInfobox.fields = [
  "kind",
  "chain",
  "date",
  "time",
  "dateEnd",
  "block",
  "blockEnd",
  "caption",
  "series",
  "video",
  "join",
  "reorgDepth",
  "doubleSpent",
  "location",
  "speakers",
  "managed",
  "canonical",
];

EventInfobox.relations = ["speaker", "subjectOf"];
