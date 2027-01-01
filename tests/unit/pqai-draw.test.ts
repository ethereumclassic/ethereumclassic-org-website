import { expect, test } from "vitest";
import { draw } from "../../src/pqai/draw";

test("a draw is one client that is not Core-Geth, or three of all five, and each comes up", () => {
  const alone = new Set<string>();
  const together = new Set<string>();
  for (let i = 0; i < 400; i++) {
    for (const one of draw(1)) alone.add(one);
    const three = draw(3);
    expect(new Set(three).size).toBe(3);
    for (const client of three) together.add(client);
  }
  expect([...alone].sort()).toEqual(["fukuii", "getc", "nethermind", "retc"]);
  expect([...together].sort()).toEqual(["core-geth", "fukuii", "getc", "nethermind", "retc"]);
});
