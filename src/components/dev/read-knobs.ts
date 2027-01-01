import { readFileSync } from "node:fs";
import { type Knob, parseKnobs } from "./knob-css";

export function readKnobs(): Knob[] {
  return parseKnobs({
    tokens: readFileSync("src/styles/tokens.css", "utf8"),
    global: readFileSync("src/styles/global.css", "utf8"),
  });
}
