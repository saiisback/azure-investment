import { describe, expect, it } from "vitest";
import {
  navigation,
  pillars,
  proofPoints,
  sectors,
  strategies,
} from "./investment-content";

describe("investment content", () => {
  it("defines the four approved investment categories", () => {
    expect(strategies.map((strategy) => strategy.name)).toEqual([
      "Real Estate",
      "Private Companies",
      "Public Markets",
      "Strategic Opportunities",
    ]);
  });

  it("keeps every navigation target on the landing page", () => {
    expect(navigation.every((item) => item.href.startsWith("#"))).toBe(true);
  });

  it("contains the approved supporting groups", () => {
    expect(pillars).toHaveLength(3);
    expect(proofPoints).toHaveLength(3);
    expect(sectors).toHaveLength(5);
  });

  it("does not publish unsupported performance claims", () => {
    const copy = JSON.stringify({ strategies, pillars, proofPoints, sectors });
    expect(copy).not.toMatch(
      /guaranteed|annual return|assets under management|AUM/i,
    );
  });
});
