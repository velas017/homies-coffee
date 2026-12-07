import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { brandImages, menuImages } from "@/content/images";
import { menu } from "@/content/menu";
import { pages } from "@/content/pages";
import { menuSchema } from "@/lib/menu/model";

const publicFile = (src: string) => path.join(process.cwd(), "public", src);

describe("the menu", () => {
  it("is a valid menu", () => {
    expect(menuSchema.safeParse(menu).success).toBe(true);
  });

  it("points every photo at an image that exists", () => {
    for (const item of menu.flatMap((section) => section.items)) {
      if (item.image === null) continue;
      const image = menuImages[item.image];
      expect(image, `${item.name} names the image "${item.image}"`).toBeDefined();
      if (image) expect(existsSync(publicFile(image.src)), image.src).toBe(true);
    }
  });

  it("gives every section a short name that fits a jump button", () => {
    for (const section of menu) expect(section.shortName.length).toBeLessThanOrEqual(12);
  });
});

describe("the menu's rules", () => {
  const section = menu[0];

  it("refuse two items with the same id", () => {
    if (!section) throw new Error("the menu has no sections");
    const twice = [{ ...section, items: [...section.items, ...section.items] }];
    expect(menuSchema.safeParse(twice).success).toBe(false);
  });

  it("refuse two prices in a section that names no sizes", () => {
    if (!section) throw new Error("the menu has no sections");
    expect(menuSchema.safeParse([{ ...section, sizes: null }]).success).toBe(false);
  });

  it("refuse a price that is not whole cents", () => {
    if (!section?.items[0]) throw new Error("the menu has no items");
    const bad = [{ ...section, items: [{ ...section.items[0], prices: [6.5] }] }];
    expect(menuSchema.safeParse(bad).success).toBe(false);
  });
});

describe("brand images", () => {
  it.each(Object.entries(brandImages))("%s exists", (_name, image) => {
    expect(existsSync(publicFile(image.src)), image.src).toBe(true);
  });
});

describe("page copy", () => {
  it("has a title of at most 55 characters", () => {
    expect(pages.home.title.length).toBeLessThanOrEqual(55);
  });

  it("has a description of 120 to 160 characters", () => {
    expect(pages.home.description.length).toBeGreaterThanOrEqual(120);
    expect(pages.home.description.length).toBeLessThanOrEqual(160);
  });
});
