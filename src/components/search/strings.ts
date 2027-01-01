import type { Ui } from "../../i18n/ui";
import type { SearchStrings } from "./search-types";

export function searchStrings(t: Ui): SearchStrings {
  const {
    title: _title,
    description: _description,
    noScript: _noScript,
    failed: _failed,
    ...rest
  } = t.search;
  const types: Record<string, string> = {};
  for (const [type, [one]] of Object.entries(t.types)) types[type] = one;
  return {
    ...rest,
    types: { ...types, opinion: t.kinds.opinion ?? "Opinion" },
  };
}
