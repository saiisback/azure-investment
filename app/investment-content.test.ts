import { describe, expect, it } from "vitest";
import {
  investmentProcess,
  navigation,
  opportunityFocus,
  pillars,
  perspectiveFeature,
  proofPoints,
  sectors,
  strategies,
} from "./investment-content";

describe("investment content", () => {
  it("defines the six approved investment categories", () => {
    expect(strategies.map((strategy) => strategy.name)).toEqual([
      "Real Estate",
      "Private Companies",
      "Public Markets",
      "Private Credit",
      "Infrastructure",
      "Strategic Opportunities",
    ]);
  });

  it("supports the approved editorial extension", () => {
    expect(opportunityFocus).toHaveLength(3);
    expect(investmentProcess.map((item) => item.title)).toEqual([
      "Originate",
      "Test",
      "Commit",
      "Steward",
    ]);
    expect(
      new Set([
        ...opportunityFocus.map((item) => item.image),
        perspectiveFeature.image,
      ]).size,
    ).toBe(4);
  });

  it("keeps every navigation target on the landing page", () => {
    expect(navigation.every((item) => item.href.startsWith("#"))).toBe(true);
  });

  it("contains the approved supporting groups", () => {
    expect(pillars).toHaveLength(3);
    expect(proofPoints).toHaveLength(3);
    expect(sectors).toHaveLength(6);
  });

  it("does not publish unsupported performance claims", () => {
    const copy = JSON.stringify({ strategies, pillars, proofPoints, sectors });
    expect(copy).not.toMatch(
      /guaranteed|annual return|assets under management|AUM/i,
    );
  });
});
