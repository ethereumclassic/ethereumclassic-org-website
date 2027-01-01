import { MoreLink } from "../ui/MoreLink";
import { EntityRow, Kicker, RowList } from "../ui/primitives";
import type { CallCard } from "./call-data";

export interface NextCallStrings {
  nextCall: string;
  joinCall: string;
  allCalls: string;
  utc: string;
}

export function NextCall({ call, strings }: { call?: CallCard; strings: NextCallStrings }) {
  if (!call) return null;
  const when = (
    <time dateTime={call.time ? `${call.date}T${call.time}Z` : call.date}>
      {call.date}
      {call.time ? ` ${call.time} ${strings.utc}` : ""}
    </time>
  );
  return (
    <section data-section="next-call" aria-labelledby="next-call-h" className="mt-v-6 mb-0">
      <Kicker as="h2" id="next-call-h" className="mt-0 mb-v-1.5">
        {strings.nextCall}
      </Kicker>
      <RowList className="m-0">
        <EntityRow title={call.title} href={call.href} meta={[when]} summary={call.summary}>
          {call.join || call.all ? (
            <p className="m-0 mt-v-1 flex flex-wrap gap-x-4 gap-v-0.5">
              {call.join ? (
                <MoreLink href={call.join} rel="noopener" size="sm">
                  {strings.joinCall}
                </MoreLink>
              ) : null}
              {call.all ? (
                <MoreLink href={call.all} size="sm">
                  {strings.allCalls}
                </MoreLink>
              ) : null}
            </p>
          ) : null}
        </EntityRow>
      </RowList>
    </section>
  );
}
