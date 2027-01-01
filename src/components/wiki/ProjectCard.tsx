import { fill } from "../../i18n/format";
import { capitalise, ui, valueLabel } from "../../i18n/ui";
import { uiWiki } from "../../i18n/ui-wiki";
import { ArrowOutIcon, StarIcon } from "../ui/Icons";
import {
  type ChipItem,
  EntityRow,
  type EntityRowSize,
  entityRowLead,
  IconButton,
  IconTile,
  type SquareSize,
} from "../ui/primitives";
import { EntityIcon } from "./EntityIcon";
import { type ProjectCardProps, trustLabel } from "./project-card";

export function projectChips(card: ProjectCardProps): ChipItem[] {
  const t = ui(card.locale);
  const chips: ChipItem[] = [];
  if (card.item.popular) chips.push({ label: card.item.popular, tone: "positive", star: true });
  if (card.lifecycle) {
    chips.push({
      label:
        card.lifecycle === "retired" && card.lifecycleSince
          ? fill(t.retired.since, { date: card.lifecycleSince.slice(0, 4) })
          : capitalise(valueLabel(t, "lifecycle", card.lifecycle)),
      tone: "caution",
    });
  }
  if (card.reported) chips.push({ label: t.retired.reported, tone: "caution" });
  for (const p of card.platforms) chips.push({ label: capitalise(valueLabel(t, "platform", p)) });
  for (const s of card.trust) chips.push({ label: trustLabel(card.locale, s), tone: "positive" });
  return chips;
}

export function siteLink(card: ProjectCardProps): string | undefined {
  const pick =
    card.links.find((l) => l.kind === "homepage") ??
    card.links.find((l) => l.kind === "app") ??
    card.links[0];
  return pick?.url;
}

function ProjectIcon({ card, size }: { card: ProjectCardProps; size: SquareSize }) {
  return (
    <span
      data-row-icon=""
      data-brand={card.color ? "" : undefined}
      style={card.color ? ({ "--brand": card.color } as Record<string, string>) : undefined}
      className="inline-grid flex-none self-start data-brand:border-s-strong data-brand:border-s-(--brand) data-brand:ps-0.5"
    >
      {card.icon ? (
        <EntityIcon image={card.icon} size={size} background={card.iconBackground} />
      ) : (
        <IconTile monogram={card.monogram.slice(0, 1)} size={size} />
      )}
    </span>
  );
}

function lineProps(line: number | undefined): Record<string, unknown> | undefined {
  return line ? { style: { "--row-n": line } } : undefined;
}

export function ProjectName({ card, line }: { card: ProjectCardProps; line?: number }) {
  const { item } = card;
  const pairs = card.blocks?.exchange?.pairs;
  const pairList = Array.isArray(pairs) && pairs.length > 0 ? pairs.join(", ") : undefined;
  return (
    <EntityRow
      itemProps={lineProps(line)}
      size="comfortable"
      title={item.title}
      href={item.url}
      stub={item.stub}
      retired={card.lifecycle === "retired"}
      titleLines={2}
      summary={pairList}
      lead={<ProjectIcon card={card} size={entityRowLead.comfortable} />}
      featured={Boolean(item.popular)}
      trail={
        item.popular ? (
          <span data-row-popular="" title={item.popular}>
            <StarIcon />
            <span className="sr-only">{item.popular}</span>
          </span>
        ) : undefined
      }
      hooks={{
        "data-row": "project",
        "data-variant": "name",
        "data-kind": "project",
        "data-project": item.key,
        "data-lifecycle": card.lifecycle,
      }}
    />
  );
}

export function ProjectCard({
  card,
  full = false,
  size = "comfortable",
  line,
}: {
  card: ProjectCardProps;
  full?: boolean;
  size?: EntityRowSize;
  line?: number;
}) {
  const t = ui(card.locale);
  const site = siteLink(card);
  const { item } = card;
  // projectChips already leads with the Popular chip, so the row takes `featured` alone to
  // avoid a second one.
  return (
    <EntityRow
      itemProps={lineProps(line)}
      size={size}
      title={item.title}
      href={item.url}
      stub={item.stub}
      retired={card.lifecycle === "retired"}
      lead={<ProjectIcon card={card} size={entityRowLead[size]} />}
      summary={item.summary}
      lines={full ? "full" : 2}
      chips={projectChips(card)}
      more={t.chrome.more}
      featured={Boolean(item.popular)}
      trail={
        site ? (
          <IconButton
            as="a"
            variant="bare"
            size="sm"
            href={site}
            rel="noopener"
            data-row-site=""
            label={fill(uiWiki(card.locale).visit, { title: item.title })}
          >
            <ArrowOutIcon />
          </IconButton>
        ) : undefined
      }
      hooks={{
        "data-row": "project",
        "data-kind": "project",
        "data-project": item.key,
        "data-lifecycle": card.lifecycle,
        "data-reported": card.reported ? "" : undefined,
      }}
    />
  );
}
