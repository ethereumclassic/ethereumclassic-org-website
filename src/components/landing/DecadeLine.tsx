import { useEffect, useRef, useState } from "react";
import { intlLocale } from "../../i18n/locales";
import type { FigureKey, LiveDoc } from "../../live/types";
import { useLiveDoc } from "../data/LiveFigures";
import { claimClass, factClass } from "./classes";

export interface DecadeLineProps {
  snapshot: LiveDoc;
  template: string;
  short: string;
  genesis: { text: string; href: string };
  years: number;
  locale?: string;
}

const COUNT_MS = 1400;
const TICK_MS = 50;

const easeOut = (t: number) => 1 - (1 - t) ** 3;

function runOn(value: number, fetchedAt: string, perSecond: number, now: number | null): bigint {
  const base = BigInt(Math.round(value));
  if (now === null || perSecond <= 0) return base;
  const seconds = Math.max(0, (now - Date.parse(fetchedAt)) / 1000);
  return base + BigInt(Math.floor(perSecond * seconds));
}

const share = (total: bigint, progress: number) =>
  progress >= 1 ? total : (total * BigInt(Math.round(easeOut(progress) * 1e6))) / 1_000_000n;

export function DecadeLine({
  snapshot,
  template,
  short,
  genesis,
  years,
  locale = "en",
}: DecadeLineProps) {
  const doc = useLiveDoc(snapshot);
  const ref = useRef<HTMLParagraphElement>(null);
  // null renders the totals as fetched, which matches the server render.
  const [now, setNow] = useState<number | null>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    let frame = 0;
    const start = () => {
      const began = performance.now();
      setProgress(0);
      const step = () => {
        const t = Math.min(1, (performance.now() - began) / COUNT_MS);
        setProgress(t);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
      setNow(Date.now());
      tick = window.setInterval(() => setNow(Date.now()), TICK_MS);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      start();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      clearInterval(tick);
    };
  }, []);

  const figure = (key: FigureKey) => doc.figures[key];
  const height = figure("height");
  const work = figure("totalDifficulty");
  const tx = figure("transactionsTotal");
  const blockTime = figure("blockTime")?.value ?? 13;
  const hashrate = figure("hashrate")?.value ?? 0;
  const perDay = figure("transactions24h")?.value ?? 0;

  const number = new Intl.NumberFormat(intlLocale(locale));
  const show = (total: bigint | undefined) =>
    total === undefined ? "" : number.format(share(total, progress));
  const fills: Record<string, string> = {
    blocks: show(height && runOn(height.value, height.fetchedAt, 1 / blockTime, now)),
    tx: show(tx && runOn(tx.value, tx.fetchedAt, perDay / 86400, now)),
    hashes: show(work && runOn(work.value, work.fetchedAt, hashrate, now)),
  };
  const sentence = tx ? template : short;

  return (
    <p className={factClass} ref={ref} data-decade-line="">
      {sentence.split(/\{(\w+)\}/).map((bit, i) => {
        if (i % 2 === 0) return bit;
        if (bit === "genesis") {
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: the parts are fixed by the template.
            <a key={i} className={claimClass} href={genesis.href}>
              {genesis.text}
            </a>
          );
        }
        if (bit === "years") return number.format(years);
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: the parts are fixed by the template.
            key={i}
            className="live-num font-mono text-[0.92em] tracking-display whitespace-nowrap text-head tabular-nums"
            data-total={bit}
          >
            {fills[bit] ?? ""}
          </span>
        );
      })}
    </p>
  );
}
