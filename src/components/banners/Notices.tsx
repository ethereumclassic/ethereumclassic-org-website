import { fill } from "../../i18n/format";
import { Notice, type NoticeVariant } from "../ui/primitives";

export interface DisclaimerProps {
  kind: string;
  title: string;
  text: string;
  link?: { href: string; label: string };
}

const variants: Record<string, NoticeVariant> = { verify: "caution" };

const lead = (title: string): string => (/[.!?。]$/.test(title) ? title : `${title}.`);

export function Disclaimer({ kind, title, text, link }: DisclaimerProps) {
  return (
    <Notice variant={variants[kind] ?? "note"} lead={lead(title)} data-disclaimer={kind}>
      {text}
      {link ? (
        <>
          {" "}
          <a href={link.href}>{link.label}</a>
        </>
      ) : null}
    </Notice>
  );
}

export interface ProjectReportProps {
  by: string;
  byUrl?: string;
  url: string;
  date: string;
  reason: string;
  outcome?: string;
}

export interface ProjectNoticeProps {
  reports: ProjectReportProps[];
  strings: {
    reportsTitle: string;
    reportBy: string;
    outcomes: Record<string, string>;
  };
}

export function ProjectNotices({ reports, strings }: ProjectNoticeProps) {
  return (
    <>
      {reports.length > 0 ? (
        <aside data-banner="reported" role="note" data-pagefind-ignore="">
          <p>
            <strong>{strings.reportsTitle}</strong>
          </p>
          <ul>
            {reports.map((r) => {
              const [before, after] = strings.reportBy.split("{by}") as [string, string?];
              return (
                <li key={r.url} data-outcome={r.outcome ?? "unresolved"}>
                  {before}
                  {r.byUrl ? <a href={r.byUrl}>{r.by}</a> : r.by}
                  {fill(after ?? "", { date: r.date })} <q>{r.reason}</q>{" "}
                  <a href={r.url} rel="nofollow">
                    {r.url.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                  {r.outcome ? ` (${strings.outcomes[r.outcome] ?? r.outcome})` : null}
                </li>
              );
            })}
          </ul>
        </aside>
      ) : null}
    </>
  );
}
