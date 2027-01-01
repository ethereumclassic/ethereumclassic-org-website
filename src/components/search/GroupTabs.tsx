import { formatCount } from "../../i18n/format";
import { tabClass, tabCountClass, tabItemClass, tabListClass } from "../ui/filter-tabs";
import type { HitGroup, SearchGroup } from "./search-model";
import type { SearchStrings } from "./search-types";

export const groupId = (group: SearchGroup) => `results-${group}`;

export function GroupTabs({
  groups,
  total,
  complete,
  strings,
}: {
  groups: HitGroup[];
  total: number;
  complete: boolean;
  strings: SearchStrings;
}) {
  const count = (n: number) => (
    <data value={n} data-count="" className={tabCountClass}>
      {formatCount(n, "en")}
    </data>
  );
  return (
    <nav
      aria-label={strings.tabs}
      data-filter-tabs=""
      data-search-tabs=""
      data-pagefind-ignore=""
      className="mt-v-3 mb-0"
    >
      <ul className={tabListClass}>
        <li className={tabItemClass}>
          <a
            className={tabClass}
            href={`#${groupId(groups[0].group)}`}
            aria-current="page"
            aria-label={`${strings.tabAll}, ${formatCount(total, "en")}`}
          >
            {strings.tabAll}
            {count(total)}
          </a>
        </li>
        {groups.map((group) => (
          <li key={group.group} className={tabItemClass}>
            <a
              className={tabClass}
              href={`#${groupId(group.group)}`}
              aria-label={
                complete
                  ? `${strings.groups[group.group]}, ${formatCount(group.hits.length, "en")}`
                  : undefined
              }
            >
              {strings.groups[group.group]}
              {complete ? count(group.hits.length) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
