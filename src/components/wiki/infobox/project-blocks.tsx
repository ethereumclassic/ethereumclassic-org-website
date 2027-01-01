import type { ReactNode } from "react";
import { capitalise, type Ui, valueLabel } from "../../../i18n/ui";
import type { InfoboxProps } from "../infobox";
import { ContractLink } from "./project-trust";
import { External, Group, Joined, Ref, Row, siteName, Values } from "./shared";

export const blockOrder = [
  "pool",
  "exchange",
  "wallet",
  "rpc",
  "client",
  "dapp",
  "merchant",
  "explorer",
  "channel",
  "mining-software",
] as const;

interface Endpoint {
  url: string;
  network?: string;
  label?: string;
}

function Endpoints({ endpoints, refs }: { endpoints: Endpoint[]; refs: InfoboxProps["refs"] }) {
  const seen = new Set<string>();
  const unique = endpoints.filter((e) => {
    const key = `${e.network ?? ""} ${e.url}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return (
    <ul>
      {unique.map((e) => (
        <li key={`${e.network ?? ""} ${e.url}`}>
          <External href={e.url}>{e.label ?? siteName(e.url)}</External>
          {e.network ? (
            <>
              {", "}
              <Ref id={e.network} refs={refs} />
            </>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function blockValue(t: Ui, key: string, value: unknown, refs: InfoboxProps["refs"]): ReactNode {
  switch (key) {
    case "fee":
      return `${value}%`;
    case "minPayout":
      return `${value} ETC`;
    case "archive":
      return value ? t.infobox.yes : t.infobox.no;
    case "endpoints":
      return <Endpoints endpoints={value as Endpoint[]} refs={refs} />;
    case "contracts":
      return (
        <ul>
          {(value as { address: string; label?: string }[]).map((c) => (
            <li key={c.address}>
              <ContractLink address={c.address} label={c.label} />
            </li>
          ))}
        </ul>
      );
    case "kinds":
    case "syncModes":
    case "gpus":
      return <Values t={t} field={key} values={value as string[]} />;
    case "kyc":
    case "wasp":
    case "custody":
      return valueLabel(t, key, value as string);
    default:
      if (Array.isArray(value)) return <Joined values={value as string[]} render={(v) => v} />;
      return String(value);
  }
}

function filled(block: Record<string, unknown>): [string, unknown][] {
  return Object.entries(block).filter(
    ([, v]) => v !== undefined && !(Array.isArray(v) && v.length === 0),
  );
}

export function BlockRows({
  t,
  block,
  refs,
  endpointsLabel,
}: {
  t: Ui;
  block: Record<string, unknown>;
  refs: InfoboxProps["refs"];
  endpointsLabel?: string;
}) {
  return (
    <>
      {filled(block).map(([key, value]) => (
        <Row
          key={key}
          name={key}
          label={
            key === "endpoints" && endpointsLabel
              ? endpointsLabel
              : (t.infobox.blocksFields[key] ?? key)
          }
        >
          {blockValue(t, key, value, refs)}
        </Row>
      ))}
    </>
  );
}

export function CategoryBlock({
  t,
  name,
  block,
  refs,
}: {
  t: Ui;
  name: string;
  block: Record<string, unknown>;
  refs: InfoboxProps["refs"];
}) {
  if (filled(block).length === 0) return null;
  const label = capitalise(valueLabel(t, "category", name));
  return (
    <Group name={`block-${name}`} label={label}>
      <BlockRows t={t} block={block} refs={refs} endpointsLabel={label} />
    </Group>
  );
}
