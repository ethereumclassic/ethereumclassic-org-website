import type { ReactNode } from "react";
import type { Ui } from "../../../i18n/ui";
import { CheckIcon, CloseIcon } from "../../ui/Icons";
import { cx } from "../../ui/primitives";
import { checklist, type TrustSignal, trustLabel, trustSignals } from "../project-card";
import { External, Joined } from "./shared";

export interface ProjectTrust {
  openSource?: { repo: string; license?: string };
  audits?: string[];
  verifiedContracts?: string[];
  ipfsFrontend?: string;
  testSuite?: string;
}

export function contractUrl(address: string): string {
  return `https://etc.blockscout.com/address/${address}?tab=contract`;
}

export function shortAddress(address: string): string {
  return address.length > 12 ? `${address.slice(0, 6)}…${address.slice(-4)}` : address;
}

export function ContractLink({ address, label }: { address: string; label?: string }) {
  return (
    <External href={contractUrl(address)}>
      {label ?? <code title={address}>{shortAddress(address)}</code>}
    </External>
  );
}

function trustRows(
  trust: ProjectTrust,
  t: Ui,
  locale: string,
): Partial<Record<TrustSignal, ReactNode>> {
  const rows: Partial<Record<TrustSignal, ReactNode>> = {};
  if (trust.openSource) {
    rows.openSource = (
      <>
        <External href={trust.openSource.repo}>{trustLabel(locale, "openSource")}</External>
        {trust.openSource.license
          ? `, ${t.infobox.trustLicence} ${trust.openSource.license}`
          : null}
      </>
    );
  }
  if (trust.audits?.length) {
    rows.audits = (
      <>
        {trustLabel(locale, "audits")}{" "}
        <Joined
          values={trust.audits.map((url, i) => ({ url, n: i + 1 }))}
          render={({ url, n }) => (
            <External href={url}>
              {t.infobox.trustAudit} {n}
            </External>
          )}
        />
      </>
    );
  }
  if (trust.verifiedContracts?.length) {
    const [first, ...others] = trust.verifiedContracts;
    rows.verifiedContracts = (
      <>
        <External href={contractUrl(first as string)}>
          {trustLabel(locale, "verifiedContracts")}
        </External>
        {others.map((address, i) => (
          <span key={address}>
            {" "}
            <External href={contractUrl(address)}>{i + 2}</External>
          </span>
        ))}
      </>
    );
  }
  if (trust.ipfsFrontend) {
    const value = trust.ipfsFrontend;
    rows.ipfsFrontend = (
      <>
        {trustLabel(locale, "ipfsFrontend")}{" "}
        {/^https?:\/\//.test(value) ? <External href={value} /> : <code>{value}</code>}
      </>
    );
  }
  if (trust.testSuite) {
    rows.testSuite = <External href={trust.testSuite}>{trustLabel(locale, "testSuite")}</External>;
  }
  return rows;
}

export function Trust({
  trust,
  t,
  locale,
}: {
  trust: ProjectTrust | undefined;
  t: Ui;
  locale: string;
}) {
  if (!trust) return null;
  const rows = trustRows(trust, t, locale);
  const shown = trustSignals.filter((key) => rows[key] !== undefined);
  return shown.length > 0 ? (
    <ul>
      {shown.map((key) => (
        <li key={key} data-trust={key}>
          <CheckMark passed />
          {rows[key]}
        </li>
      ))}
    </ul>
  ) : null;
}

function CheckMark({ passed }: { passed: boolean }) {
  const className = cx("me-1.5", passed ? "text-accent" : "text-dim");
  return passed ? <CheckIcon className={className} /> : <CloseIcon className={className} />;
}

export function Checklist({
  trust,
  t,
  locale,
}: {
  trust: ProjectTrust | undefined;
  t: Ui;
  locale: string;
}) {
  const rows = trust ? trustRows(trust, t, locale) : {};
  const level = checklist.filter((key) => rows[key] !== undefined).length;
  return (
    <div data-checklist={level}>
      <ul>
        {checklist.map((key) => {
          const row = rows[key];
          return (
            <li
              key={key}
              data-check={key}
              data-passed={row !== undefined ? "" : undefined}
              className={row !== undefined ? "[&_code]:break-all" : "text-dim"}
            >
              <CheckMark passed={row !== undefined} />
              {row ?? trustLabel(locale, key)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
