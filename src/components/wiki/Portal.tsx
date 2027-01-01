import type { ComponentType, ReactNode } from "react";
import type { TreeIconName } from "../../layouts/tree-icons";
import { KindIcon } from "../search/KindGlyph";
import { CategoryIcon } from "../ui/CategoryIcon";
import { cx, EntityRow, linkTitle, RowList } from "../ui/primitives";

export function PortalHead({
  id,
  title,
  icon: Icon,
  kind,
  href,
  count,
  shown,
  children,
  className,
}: {
  id: string;
  title: string;
  icon?: ComponentType<{ className?: string }>;
  kind?: string;
  href?: string;
  count?: number;
  shown?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-portal-head=""
      className={cx("mb-v-3 flex items-baseline justify-between gap-4", className)}
    >
      <h2 id={id} className={portalHeading}>
        {Icon ? (
          <Icon className={portalIcon} />
        ) : kind ? (
          <KindIcon type={kind} className={portalIcon} />
        ) : null}
        {href ? (
          <a href={href} className={linkTitle}>
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      {shown !== undefined && (
        <p data-portal-count="" className="m-0 font-mono text-meta text-dim">
          {count === undefined ? shown : <data value={count}>{shown}</data>}
        </p>
      )}
      {children}
    </div>
  );
}

export const portalHeading = "m-0";

const portalIcon = "me-[0.4em] text-dim";

export interface PortalRow {
  href: string;
  name: string;
  count: number;
  shown: string;
  line?: string;
  icon?: TreeIconName;
  hooks: Record<`data-${string}`, string | undefined>;
}

function PortalCount({ row }: { row: PortalRow }) {
  return (
    <data value={row.count} className="font-mono text-meta text-dim">
      {row.shown}
    </data>
  );
}

function RowIcon({ name }: { name: TreeIconName }) {
  return (
    <span className="text-dim">
      <CategoryIcon name={name} />
    </span>
  );
}

export function PortalRows({ rows, grid = false }: { rows: readonly PortalRow[]; grid?: boolean }) {
  return (
    <RowList data-portal-rows="" grid={grid}>
      {rows.map((row) => (
        <EntityRow
          key={row.href}
          size="dense"
          title={row.name}
          href={row.href}
          summary={row.line}
          lead={row.icon ? <RowIcon name={row.icon} /> : undefined}
          lines="full"
          trail={<PortalCount row={row} />}
          hooks={row.hooks}
        />
      ))}
    </RowList>
  );
}
