import { describe, expect, it } from "vitest";
import { callPart } from "../../src/graph/calls";

describe("callPart", () => {
  it("takes the number and the subject apart in every locale", () => {
    expect(
      callPart({ en: "Community Call 64: PQAI Pathway", zh: "社区电话会议 64：PQAI 路径" }),
    ).toEqual({ part: 64, ownTitles: { en: "PQAI Pathway", zh: "PQAI 路径" } });
  });

  it("keeps a number and a colon in the subject", () => {
    expect(callPart({ en: "Community Call 42: ECIP 1559: The Path" })).toEqual({
      part: 42,
      ownTitles: { en: "ECIP 1559: The Path" },
    });
  });

  it("leaves a call with no number or no subject whole", () => {
    expect(callPart({ en: "Community Call 66" })).toBeUndefined();
    expect(callPart({ en: "Community Call: 10 Years of Classic" })).toBeUndefined();
  });
});
