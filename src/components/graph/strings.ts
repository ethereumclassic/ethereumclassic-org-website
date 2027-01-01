import type { Ui } from "../../i18n/ui";
import type { LocalGraphStrings } from "./LocalGraph";

export function kindLabels(t: Ui): Record<string, string> {
  const kinds: Record<string, string> = { post: t.graph.post, video: t.graph.video };
  for (const [type, [one]] of Object.entries(t.types)) kinds[type] = one;
  return kinds;
}

export function localGraphStrings(t: Ui): LocalGraphStrings {
  const { post: _post, video: _video, ...rest } = t.graph;
  return { ...rest, kinds: kindLabels(t) };
}
