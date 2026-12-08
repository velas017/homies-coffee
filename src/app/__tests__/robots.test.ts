import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots.txt", () => {
  it("lets crawlers read the site, so link previews work", () => {
    // Staying out of search is the layout's `noindex` tag, not this file.
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });
});
