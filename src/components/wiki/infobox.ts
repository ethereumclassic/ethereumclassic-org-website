import type { ComponentType } from "react";
import type { EntityType } from "../../schemas/entity-types";
import type { LinkItem, RelationGroupProps } from "./items";

export interface InfoboxProps {
  id: string;
  type: EntityType;
  locale: string;
  title: string;
  data: Record<string, unknown>;
  relations: RelationGroupProps[];
  refs: Record<string, LinkItem>;
  heading: string;
}

export type InfoboxComponent = ComponentType<InfoboxProps>;
