import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { TIER_ORDER, TIERS } from "./tiers";

describe("tiers", () => {
  it("are ordered from most to least urgent", () => {
    expect(TIER_ORDER).toEqual(["crimson", "amber", "green", "blue"]);
  });

  it.each(TIER_ORDER)("%s card text meets WCAG AA (4.5:1)", (id) => {
    const { bg, ink } = TIERS[id];
    expect(contrastRatio(bg, ink)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("contrastRatio", () => {
  it("is 21 for black on white", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
  });

  it("rejects a colour that is not #RRGGBB", () => {
    expect(() => contrastRatio("red", "#FFFFFF")).toThrow();
  });
});