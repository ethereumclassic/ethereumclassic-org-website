import { fill } from "../../../i18n/format";
import { capitalise, type Ui, valueLabel } from "../../../i18n/ui";
import type { WikiUi } from "../../../i18n/ui-wiki";
import { isCurrent, type Role, scopeUrl } from "../../../schemas/roles";
import type { LinkItem } from "../items";
import { External, Ref } from "./shared";

export function roleDates(role: Pick<Role, "since" | "until">, w: WikiUi): string | undefined {
  if (role.since && role.until) return fill(w.roles.span, { since: role.since, until: role.until });
  if (role.until) return fill(w.roles.until, { date: role.until });
  if (role.since) return fill(w.roles.since, { date: role.since });
  return undefined;
}

export function RoleRows({
  values: roles,
  refs,
  t,
  w,
}: {
  /** Named `values` so an empty list leaves the Row out (isBlank in shared.tsx). */
  values: readonly Role[] | undefined;
  refs: Record<string, LinkItem>;
  t: Ui;
  w: WikiUi;
}) {
  if (!roles || roles.length === 0) return null;
  const ordered = [...roles].sort((a, b) => Number(isCurrent(b)) - Number(isCurrent(a)));
  return (
    <ul>
      {ordered.map((role) => {
        const href = scopeUrl(role);
        const dates = roleDates(role, w);
        return (
          <li
            key={`${role.kind} ${role.scope} ${role.since ?? ""}`}
            data-role-kind={role.kind}
            data-role-current={isCurrent(role) ? "" : undefined}
            className="py-v-0.5"
          >
            {capitalise(valueLabel(t, "roleKind", role.kind))},{" "}
            {role.entity && refs[role.entity] ? (
              <Ref id={role.entity} refs={refs} />
            ) : href ? (
              <External href={href}>{role.scope}</External>
            ) : (
              role.scope
            )}
            {dates ? <small className="text-dim"> ({dates})</small> : null}
          </li>
        );
      })}
    </ul>
  );
}
