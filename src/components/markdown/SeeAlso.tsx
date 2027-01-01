import { Kicker } from "../ui/primitives/Kicker";
import { InlineList, type InlineListItem } from "../wiki/InlineList";

export function SeeAlso({ label, items }: { label: string; items: readonly InlineListItem[] }) {
  return (
    <aside className="not-prose my-v-4" data-directive="see-also">
      <Kicker tone="dim" className="m-0 mb-v-1">
        {label}
      </Kicker>
      <InlineList items={items} />
    </aside>
  );
}
