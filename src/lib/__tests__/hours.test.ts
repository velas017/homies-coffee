import { describe, expect, it } from "vitest";
import { describeDays, formatClock, hoursSummary, weekRows } from "@/lib/hours";
import { siteConfig } from "@/lib/site-config";

describe("formatClock", () => {
  it.each([
    ["08:00", "8 AM"],
    ["14:00", "2 PM"],
    ["00:00", "12 AM"],
    ["12:00", "12 PM"],
    ["13:30", "1:30 PM"],
  ])("%s is %s", (time, expected) => {
    expect(formatClock(time)).toBe(expected);
  });

  it("refuses a time that is not 24-hour HH:MM", () => {
    expect(() => formatClock("8am")).toThrow();
    expect(() => formatClock("24:00")).toThrow();
  });
});

describe("describeDays", () => {
  it.each([
    [[1, 2, 3, 4, 5], "Monday to Friday"],
    [[6, 0], "Saturday, Sunday"],
    [[1, 3, 5], "Monday, Wednesday, Friday"],
    [[1, 2, 3, 6], "Monday to Wednesday, Saturday"],
    [[0, 1, 2, 3, 4, 5, 6], "Monday to Sunday"],
  ])("%j is %s", (days, expected) => {
    expect(describeDays(days)).toBe(expected);
  });
});

describe("the posted hours", () => {
  it("read the way the business posts them", () => {
    expect(hoursSummary(siteConfig.hours)).toBe("Monday to Friday, 8 AM to 2 PM");
  });

  it("list the open days, then the closed days", () => {
    expect(weekRows(siteConfig.hours)).toEqual([
      { days: "Monday to Friday", hours: "8 AM to 2 PM" },
      { days: "Saturday, Sunday", hours: "Closed" },
    ]);
  });

  it("show no closed row for a seven-day week", () => {
    const everyDay = { days: [0, 1, 2, 3, 4, 5, 6], opens: "08:00", closes: "14:00" };
    expect(weekRows(everyDay)).toHaveLength(1);
  });
});
