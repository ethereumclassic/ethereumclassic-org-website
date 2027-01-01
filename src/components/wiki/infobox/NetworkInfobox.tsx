import { ui } from "../../../i18n/ui";
import { uiWiki } from "../../../i18n/ui-wiki";
import type { InfoboxProps } from "../infobox";
import { Box, CommonRows, Group, LifecycleRow, RelationRows, Row } from "./shared";

interface NetworkData {
  chainId: number;
  networkId?: number;
  testnet?: boolean;
  endpoints?: { url: string; kind: string; archive?: boolean }[];
  lifecycle?: { status: string; since?: string; note?: string };
}

const relations = ["maintainedBy", "forkOf", "forkedInto", "supersedes", "supersededBy"] as const;

export function NetworkInfobox(props: InfoboxProps) {
  const t = ui(props.locale);
  const w = uiWiki(props.locale);
  const d = props.data as unknown as NetworkData;
  return (
    <Box props={props}>
      <Group name="network" label={w.groups.network}>
        <Row name="chainId" label={t.infobox.chainId}>
          <data value={d.chainId}>{String(d.chainId)}</data>
        </Row>
        <Row name="networkId" label={t.infobox.networkId}>
          {d.networkId !== undefined ? (
            <data value={d.networkId}>{String(d.networkId)}</data>
          ) : null}
        </Row>
        <Row name="testnet" label={t.infobox.testnet}>
          {d.testnet ? t.infobox.testnetValue : t.infobox.mainnet}
        </Row>
        <LifecycleRow t={t} lifecycle={d.lifecycle} />
        <RelationRows locale={props.locale} t={t} relations={props.relations} names={relations} />
        <CommonRows props={props} />
      </Group>
    </Box>
  );
}

export function networkEndpoints(
  data: Record<string, unknown>,
): { url: string; kind: string; archive?: boolean }[] {
  return ((data as unknown as NetworkData).endpoints ?? []).filter((e) => e.url);
}

NetworkInfobox.fields = ["chainId", "networkId", "testnet", "lifecycle", "endpoints"];

NetworkInfobox.relations = relations;
