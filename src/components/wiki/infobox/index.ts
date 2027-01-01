import type { EntityType } from "../../../schemas/entity-types";
import { registryEntry } from "../../../schemas/index";
import type { InfoboxComponent } from "../infobox";
import { ConceptInfobox } from "./ConceptInfobox";
import { DisambiguationInfobox } from "./DisambiguationInfobox";
import { EcipInfobox } from "./EcipInfobox";
import { EssayInfobox } from "./EssayInfobox";
import { EventInfobox } from "./EventInfobox";
import { FaqInfobox } from "./FaqInfobox";
import { ForkInfobox } from "./ForkInfobox";
import { GuideInfobox } from "./GuideInfobox";
import { HubInfobox } from "./HubInfobox";
import { NetworkInfobox } from "./NetworkInfobox";
import { OrgInfobox } from "./OrgInfobox";
import { PersonInfobox } from "./PersonInfobox";
import { ProjectInfobox } from "./ProjectInfobox";

export type FieldedInfobox = InfoboxComponent & {
  fields: readonly string[];
  relations?: readonly string[];
};

export const infoboxComponents: Record<string, FieldedInfobox> = {
  ProjectInfobox,
  PersonInfobox,
  OrgInfobox,
  ForkInfobox,
  EcipInfobox,
  ConceptInfobox,
  EssayInfobox,
  GuideInfobox,
  FaqInfobox,
  EventInfobox,
  NetworkInfobox,
  HubInfobox,
  DisambiguationInfobox,
};

export function infoboxRelations(type: EntityType): ReadonlySet<string> {
  return new Set(["partOf", ...(infoboxFor(type).relations ?? [])]);
}

export function infoboxFor(type: EntityType): FieldedInfobox {
  const name = registryEntry(type).infobox;
  const component = infoboxComponents[name];
  if (!component) throw new Error(`no infobox component named ${name} for type ${type}`);
  return component;
}
