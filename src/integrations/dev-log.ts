// Node imports this file as is and Vite loads it a second time, so it imports nothing from the
// project, uses only strippable TypeScript and keeps state on globalThis.

import { stripVTControlCharacters } from "node:util";

export interface LogEvent {
  level: "debug" | "info" | "warn" | "error" | "silent";
  label: string | null;
  message: string;
  newLine?: boolean;
}

interface State {
  errors: number;
  warnings: number;
  held: number;
  shown: number;
  timer?: ReturnType<typeof setTimeout>;
}

export interface DevLogOptions {
  color?: boolean;
  now?: () => Date;
  state?: State;
  out?: (text: string) => void;
  err?: (text: string) => void;
}

const slowMs = 3000;
const burstShown = 3;
const burstMs = 500;

export const freshState = (): State => ({ errors: 0, warnings: 0, held: 0, shown: 0 });

function sharedState(): State {
  const key = Symbol.for("neoclassic.dev-log");
  const store = globalThis as unknown as Record<symbol, State | undefined>;
  store[key] ??= freshState();
  return store[key];
}

export function wantsColor(env = process.env, tty = process.stdout.isTTY): boolean {
  if (env.NO_COLOR) return false;
  if (env.FORCE_COLOR) return env.FORCE_COLOR !== "0";
  return Boolean(tty) && env.TERM !== "dumb";
}

const codes = {
  bold: [1, 22],
  dim: [2, 22],
  red: [31, 39],
  green: [32, 39],
  yellow: [33, 39],
  cyan: [36, 39],
  errorBadge: ["1;97;41", "22;39;49"],
  warnBadge: ["30;43", "39;49"],
} as const;

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

const duration = (ms: number) => (ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`);

export function foldStack(message: string, root = process.cwd()): string[] {
  const lines: string[] = [];
  let folded = 0;
  const unfold = () => {
    if (folded) lines.push(`    … ${plural(folded, "frame")} in packages`);
    folded = 0;
  };
  for (const line of message.split("\n")) {
    const frame = /^\s+at /.test(stripVTControlCharacters(line));
    if (frame && /node_modules|\(?node:/.test(line)) {
      folded++;
      continue;
    }
    unfold();
    lines.push(line.replaceAll(`${root}/`, ""));
  }
  unfold();
  return lines;
}

const cutOff = /^(?:Error: )?Vite module runner has been closed/;

const requestLine = /^\[(\d{3})\] (\(rewrite\) )?(?:([A-Z]+) )?(\S+)(?: (\d+)ms)?\s*$/;

export default function devLog(options: DevLogOptions = {}) {
  const color = options.color ?? wantsColor();
  const now = options.now ?? (() => new Date());
  const state = options.state ?? sharedState();
  const out = options.out ?? ((text: string) => void process.stdout.write(text));
  const err = options.err ?? ((text: string) => void process.stderr.write(text));

  const paint = (name: keyof typeof codes, text: string) =>
    color ? `\x1b[${codes[name][0]}m${text}\x1b[${codes[name][1]}m` : text;
  const stamp = () => paint("dim", now().toTimeString().slice(0, 8));
  const name = (label: string) => label.replace(/^neoclassic-/, "");

  function problem(event: LogEvent): string {
    const isError = event.level === "error";
    const tone = isError ? "red" : "yellow";
    const badge = isError ? paint("errorBadge", " ERROR ") : paint("warnBadge", " WARN ");
    const [first = "", ...rest] = foldStack(event.message.trim());
    const label =
      event.label && event.label !== "SKIP_FORMAT" ? `${paint(tone, name(event.label))} ` : "";
    const head = `${stamp()} ${badge} ${label}${isError ? paint("bold", first) : first}`;
    const lines = [head, ...rest.map((line) => `${paint(tone, "┃")} ${line}`)].join("\n");
    return isError ? `\n${lines}\n\n` : `${lines}\n`;
  }

  function request(match: RegExpExecArray): string {
    const [, status = "", rewrite, method, url = "", ms] = match;
    const code = Number(status);
    const tone = code >= 500 ? "red" : code >= 400 ? "yellow" : code >= 300 ? "cyan" : "green";
    const parts = [stamp(), paint(tone, status)];
    if (method) parts.push(paint("dim", method));
    parts.push(code >= 400 ? paint(tone, url) : url);
    if (rewrite) parts.push(paint("dim", "(rewrite)"));
    if (ms) parts.push(paint(Number(ms) >= slowMs ? "yellow" : "dim", duration(Number(ms))));
    return `${parts.join(" ")}\n`;
  }

  function changed(message: string): void {
    if (state.shown < burstShown) {
      state.shown++;
      out(`${stamp()} ${paint("cyan", "changed")} ${message}\n`);
    } else {
      state.held++;
    }
    clearTimeout(state.timer);
    state.timer = setTimeout(flush, burstMs);
    state.timer.unref?.();
  }

  function flush(): void {
    clearTimeout(state.timer);
    if (state.held) {
      out(`${stamp()} ${paint("cyan", "changed")} ${paint("dim", `and ${state.held} more`)}\n`);
    }
    state.held = 0;
    state.shown = 0;
  }

  function ready(message: string): string {
    const { errors, warnings } = state;
    state.errors = 0;
    state.warnings = 0;
    const found = [
      errors ? paint("red", plural(errors, "error")) : "",
      warnings ? paint("yellow", plural(warnings, "warning")) : "",
    ].filter(Boolean);
    const status = found.length ? `${found.join(", ")} above` : paint("green", "no problems");
    return `${message.trimEnd()}\n${paint("dim", "┃")} Startup  ${status}\n\n`;
  }

  return {
    write(logged: LogEvent): void {
      const cut = logged.level === "error" && cutOff.test(stripVTControlCharacters(logged.message));
      const event: LogEvent = cut
        ? { ...logged, level: "warn", message: "the server restarted under a page, reload it" }
        : logged;
      if (event.level === "debug" || event.level === "silent") return;
      const notice = event.label === "SKIP_FORMAT" && event.level !== "error";
      if (!notice && (event.level === "error" || event.level === "warn")) {
        if (event.level === "error") state.errors++;
        else state.warnings++;
        (event.level === "error" ? err : out)(problem(event));
        return;
      }
      const plain = stripVTControlCharacters(event.message);
      if (event.label === "SKIP_FORMAT") {
        const text = /\bready in\b/.test(plain) ? ready(event.message) : event.message;
        out(text + (event.newLine === false || text.endsWith("\n\n") ? "" : "\n"));
        return;
      }
      if (event.label === "watch") {
        changed(event.message);
        return;
      }
      if (event.label === "vite" && plain === "connected.") return;
      const match = event.label ? null : requestLine.exec(plain);
      if (match) {
        out(request(match));
        return;
      }
      const label = event.label ? `${paint("dim", name(event.label))} ` : "";
      out(`${stamp()} ${label}${event.message}${event.newLine === false ? "" : "\n"}`);
    },
    flush,
    close: flush,
  };
}
