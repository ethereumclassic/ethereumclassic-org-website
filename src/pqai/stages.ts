import type { ClientNodes } from "../live/types";

export const stageClients = ["core-geth", "fukuii", "getc", "nethermind", "retc"] as const;
export type StageClient = (typeof stageClients)[number];
export const grey = "grey";
type Band = StageClient | typeof grey;
const bands: readonly Band[] = [...stageClients, grey];

export const acceptableShare = 0.49;

export type StageCounts = Record<Band, number>;

export function stageCounts(counts: ClientNodes["counts"]): StageCounts {
  const out = Object.fromEntries(bands.map((b) => [b, 0])) as StageCounts;
  for (const [key, n] of Object.entries(counts))
    out[stageClients.find((c) => c === key) ?? grey] += n;
  return out;
}

export const totalOf = (counts: StageCounts): number =>
  bands.reduce((sum, b) => sum + counts[b], 0);

export function sharesOf(client: StageClient, start: StageCounts, today: StageCounts): number[] {
  const goal = client === "core-geth" ? acceptableShare : (1 - acceptableShare) / 4;
  return [
    start[client] / (totalOf(start) || 1),
    today[client] / (totalOf(today) || 1),
    goal,
    1 / stageClients.length,
  ].map((s) => s * 100);
}

export const percent = (value: number): string =>
  `${value > 0 && value < 1 ? value.toFixed(1) : Number.isInteger(value * 4) ? value : Math.round(value)}%`;

export function split(total: number, weights: readonly number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  const exact = weights.map((w) => (total * w) / sum);
  const out = exact.map(Math.floor);
  const order = exact.map((e, i) => ({ i, rest: e % 1 })).sort((a, b) => b.rest - a.rest);
  const left = total - out.reduce((a, b) => a + b, 0);
  for (const { i } of order.slice(0, left)) out[i] = (out[i] ?? 0) + 1;
  return out;
}

export function flow(from: readonly number[], to: readonly number[]): number[][] {
  const out = from.map(() => to.map(() => 0));
  const spare = from.map((n, i) => n - Math.min(n, to[i] ?? 0));
  const room = to.map((n, i) => n - Math.min(n, from[i] ?? 0));
  from.forEach((n, i) => {
    out[i]![i] = Math.min(n, to[i] ?? 0);
  });
  for (let i = 0, j = 0; i < from.length && j < to.length; ) {
    const n = Math.min(spare[i]!, room[j]!);
    if (n > 0) out[i]![j]! += n;
    spare[i]! -= n;
    room[j]! -= n;
    if (spare[i] === 0) i++;
    else j++;
  }
  return out;
}

/**
 * The first three rows step by 9 units, 13 pixels each, since a join between two pixels shows as a
 * line.
 */
export const stageRows = [
  [0, 36],
  [135, 171],
  [324, 360],
  [951.5, 1000],
] as const;
export const headHeight = 32.5;
export const rise = 44.4;
interface StageLayout {
  lineStarts: readonly [number, number, number, number];
  columnStart: number;
  barStart: number;
  fade: boolean;
}
export const stageLayouts = {
  wide: { lineStarts: [525, 525, 420, 0], columnStart: 170, barStart: 665, fade: false },
  narrow: { lineStarts: [0, 0, 0, 0], columnStart: 0, barStart: 440, fade: true },
} as const satisfies Record<string, StageLayout>;
export type StageLayoutName = keyof typeof stageLayouts;
const barGap = 6;
const bundle = 0.78;

export interface StagePath {
  key: string;
  from: Band;
  to: Band;
  top: number;
  end: number;
  d: string;
}

const n = (value: number) => String(Math.round(value * 10) / 10);

const most = (...rows: number[][]) =>
  Math.max(1, ...rows.map((row) => row.reduce((a, b) => a + b, 0)));
const gapsOf = (row: readonly number[]) =>
  barGap * Math.max(0, row.filter((c) => c > 0).length - 1);

export function stagePaths(
  start: StageCounts,
  today: StageCounts,
  layout: StageLayoutName = "wide",
): StagePath[] {
  const { lineStarts, columnStart, barStart } = stageLayouts[layout];
  const barWidth = 1000 - barStart;
  const count = (c: StageCounts) => bands.map((b) => c[b]);
  const able = totalOf(today) - today.grey;
  const rest = (1 - acceptableShare) / 4;
  const rows = [
    count(start),
    count(today),
    [...split(able, [acceptableShare, rest, rest, rest, rest]), 0],
    [
      ...split(
        able,
        stageClients.map(() => 1),
      ),
      0,
    ],
  ];
  const sum = (row: readonly number[] = []) => row.reduce((x, y) => x + y, 0);
  const step = (barWidth - barGap * (bands.length - 1)) / most(count(start), count(today));
  const width = sum(rows[1]) * step + gapsOf(rows[1] ?? []);
  const steps = [step, step, (width - gapsOf(rows[2] ?? [])) / (able || 1)];
  const across = (stage: number, band: number, slot: number): number => {
    const row = rows[stage]!;
    if (stage === 3) {
      const column = (1000 - columnStart) / stageClients.length;
      return columnStart + (band + 0.5 + ((slot + 0.5) / (row[band] || 1) - 0.5) * bundle) * column;
    }
    const before = row.slice(0, band).reduce((a, b) => a + b, 0);
    const gaps = row.slice(0, band).filter((c) => c > 0).length;
    return barStart + gaps * barGap + (before + slot + 0.5) * (steps[stage] ?? step);
  };

  const halfOf = (stage: number, band: number): number =>
    (stage === 3
      ? (((1000 - columnStart) / stageClients.length) * bundle) / (rows[3]![band] || 1)
      : (steps[stage] ?? step)) / 2;
  const sidesOf = (stage: number, band: number, amount: number, slot = 0) =>
    [
      across(stage, band, slot) - halfOf(stage, band),
      across(stage, band, slot + amount - 1) + halfOf(stage, band),
    ] as const;
  type Sides = ReturnType<typeof sidesOf>;
  const bend = ([l0, r0]: Sides, [l1, r1]: Sides, top: number, end: number): string => {
    const mid = n((top + end) / 2);
    const side = (a: number, b: number, y: number) =>
      `C${n(a)} ${mid} ${n(b)} ${mid} ${n(b)} ${n(y)}`;
    return `M${n(l0)} ${n(top)}${side(l0, l1, end)}H${n(r1)}${side(r1, r0, top)}Z`;
  };
  const drop = ([left, right]: Sides, top: number, end: number): string =>
    `M${n(left)} ${n(top)}V${n(end)}H${n(right)}V${n(top)}Z`;

  const out: StagePath[] = [];
  lineStarts.forEach((lead, stage) => {
    const [y] = stageRows[stage] ?? [0];
    const row = rows[stage] ?? [];
    const dash = (band: Band, name: string, from: number, to: number) =>
      out.push({
        key: `line-${stage}-${name}`,
        from: band,
        to: band,
        top: y,
        end: y,
        d: to > from ? `M${n(from)} ${y}H${n(to)}` : "",
      });
    dash(grey, "lead", lead, stage === 3 ? 1000 : barStart - barGap);
    row.forEach((amount, band) => {
      const [from, to] = amount > 0 ? sidesOf(stage, band, amount) : [0, 0];
      const name = bands[band] ?? grey;
      dash(name, name, from, to);
    });
  });
  rows.forEach((row, stage) => {
    const [top, end] = stageRows[stage]!;
    row.forEach((amount, band) => {
      if (stage > 1 && bands[band] === grey) return;
      const from = stage === 0 ? top - rise : top;
      const d = amount > 0 ? drop(sidesOf(stage, band, amount), from, end) : "";
      const name = bands[band]!;
      out.push({ key: `${stage}-${name}`, from: name, to: name, top, end, d });
    });
  });
  for (let stage = 0; stage < 3; stage++) {
    const top = stageRows[stage]![1];
    const end = stageRows[stage + 1]![0];
    const from = rows[stage]!;
    const to = rows[stage + 1]!;
    if (stage === 0) {
      from.forEach((a, i) => {
        const b = to[i]!;
        const d = a && b ? bend(sidesOf(0, i, a), sidesOf(1, i, b), top, end) : "";
        const name = bands[i]!;
        out.push({ key: `0-${name}-${name}`, from: name, to: name, top, end, d });
      });
      continue;
    }
    const moves = flow(from.slice(0, -1), to.slice(0, -1));
    const used = to.map(() => 0);
    moves.forEach((targets, i) => {
      let slot = 0;
      targets.forEach((amount, j) => {
        const d =
          amount > 0
            ? bend(
                sidesOf(stage, i, amount, slot),
                sidesOf(stage + 1, j, amount, used[j]!),
                top,
                end,
              )
            : "";
        slot += amount;
        used[j]! += amount;
        const [a, b] = [bands[i]!, bands[j]!];
        out.push({ key: `${stage}-${a}-${b}`, from: a, to: b, top, end, d });
      });
    });
    if (stage === 1) {
      const last = top + (end - top) * 0.55;
      const band = bands.length - 1;
      const d = today.grey > 0 ? drop(sidesOf(1, band, today.grey), top, last) : "";
      out.push({ key: "1-grey-end", from: grey, to: grey, top, end: last, d });
    }
  }
  return out;
}
