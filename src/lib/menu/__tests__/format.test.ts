import { describe, expect, it } from "vitest";
import { formatPrice, priceSpoken, priceText } from "@/lib/menu/format";
import type { MenuItem, MenuSection } from "@/lib/menu/model";

const item = (prices: number[]): MenuItem => ({
  id: "test-drink",
  name: "Test drink",
  description: null,
  prices,
  image: null,
  soldOut: false,
});

const sized: MenuSection = {
  id: "sized",
  name: "Sized",
  shortName: "Sized",
  sizes: ["12 oz", "16 oz"],
  sizeNote: "Iced, 12 oz / 16 oz",
  kind: "drink",
  items: [item([650, 750])],
};
const extras: MenuSection = {
  ...sized,
  id: "extras",
  sizes: null,
  sizeNote: null,
  kind: "extra",
};

describe("formatPrice", () => {
  it.each([
    [650, "$6.50"],
    [800, "$8.00"],
    [475, "$4.75"],
    [50, "$0.50"],
  ])("%i cents is %s", (cents, expected) => {
    expect(formatPrice(cents)).toBe(expected);
  });
});

describe("what is shown", () => {
  it("joins two sizes with a slash", () => {
    expect(priceText(item([650, 750]), sized)).toBe("$6.50 / $7.50");
  });
  it("shows a single price alone", () => {
    expect(priceText(item([350]), sized)).toBe("$3.50");
  });
  it("marks an extra charge with a plus", () => {
    expect(priceText(item([75]), extras)).toBe("+$0.75");
  });
});

describe("what a screen reader says", () => {
  it("names the size before each price", () => {
    expect(priceSpoken(item([650, 750]), sized)).toBe("12 oz $6.50, 16 oz $7.50");
  });
  it("says a single price alone", () => {
    expect(priceSpoken(item([350]), sized)).toBe("$3.50");
  });
  it("says an extra charge in words", () => {
    expect(priceSpoken(item([75]), extras)).toBe("adds $0.75");
  });
});
