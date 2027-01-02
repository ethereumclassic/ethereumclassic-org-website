import { describe, expect, it } from "vitest";
import { breakdownEntries } from "../../src/components/data/live-format";

describe("breakdownEntries", () => {
  it("takes each share of all nodes, the ones of unknown software too", () => {
    const shares = breakdownEntries({ "core-geth": 508, besu: 15, getc: 5, nethermind: 4 }, 542);
    expect(shares.map(({ share }) => share)).toEqual(["94%", "3%", "0.9%", "0.7%"]);
  });
});
