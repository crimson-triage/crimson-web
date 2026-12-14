import { describe, expect, it } from "vitest";
import { DASHBOARD_CASES, FEATURES, HERO_CASES, MOVED_CASE_ID, WITH_CRIMSON, WITHOUT_CRIMSON } from "./home";

const allCopy = JSON.stringify({ HERO_CASES, DASHBOARD_CASES, FEATURES, WITH_CRIMSON, WITHOUT_CRIMSON });

describe("home content", () => {
  it("has five hero cases with unique ids", () => {
    expect(HERO_CASES).toHaveLength(5);
    expect(new Set(HERO_CASES.map((c) => c.id)).size).toBe(5);
  });

  it("moves a case that starts in Green", () => {
    expect(HERO_CASES.find((c) => c.id === MOVED_CASE_ID)?.tier).toBe("green");
  });

  it("pairs every 'without' line with a 'with' line", () => {
    expect(WITH_CRIMSON).toHaveLength(WITHOUT_CRIMSON.length);
  });

  it("uses no em dashes", () => {
    expect(allCopy).not.toContain("—");
  });
});