import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * WCAG 2.2 contrast, measured from the real tokens in styles/globals.css, so a
 * color change that breaks readability fails here instead of on the site.
 */
const css = readFileSync(path.join(process.cwd(), "src/styles/globals.css"), "utf8");

function token(name: string): string {
  const match = new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
  if (!match?.[1]) throw new Error(`Missing color token --color-${name}`);
  return match[1];
}

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5;
const NON_TEXT = 3;

describe("text contrast (4.5:1)", () => {
  it.each([
    ["navy text on the page", "navy", "paper"],
    ["supporting text on the page", "navy-soft", "paper"],
    ["navy heading on the yellow highlight", "navy", "sun"],
    ["button label on navy", "paper", "navy"],
    ["navy text on the photo placeholder", "navy", "mist"],
  ])("%s", (_name, fg, bg) => {
    expect(contrast(token(fg), token(bg))).toBeGreaterThanOrEqual(TEXT);
  });
});

describe("non-text contrast (3:1)", () => {
  it.each([
    ["focus ring on the page", "focus", "paper"],
    ["card and button outlines on the page", "navy", "paper"],
  ])("%s", (_name, fg, bg) => {
    expect(contrast(token(fg), token(bg))).toBeGreaterThanOrEqual(NON_TEXT);
  });
});

describe("yellow is never text on white", () => {
  it("fails the text rule on white, which is why the next test exists", () => {
    expect(contrast(token("sun"), token("paper"))).toBeLessThan(NON_TEXT);
  });

  it("no component sets yellow text", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        const full = path.join(dir, entry);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.tsx?$/.test(entry) && !entry.includes(".test.")) files.push(full);
      }
    };
    walk(path.join(process.cwd(), "src"));
    const offenders = files.filter((file) =>
      /\btext-sun\b/.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });
});
