import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FindUs } from "@/components/sections/FindUs";
import { Menu } from "@/components/sections/Menu";
import { VisitCard } from "@/components/sections/VisitCard";
import { menu } from "@/content/menu";
import { pages } from "@/content/pages";
import { conceptBy, directionsUrl, siteConfig } from "@/lib/site-config";
import { expectNoA11yViolations } from "@/test/a11y";
import { renderAccessible } from "@/test/render";

describe("the home page", () => {
  it("has no accessibility violations", async () => {
    const { container } = render(<HomePage />);
    await expectNoA11yViolations(container);
  });

  it("has one main heading, one main region, and a skip link first", () => {
    const { container } = render(<HomePage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(container.querySelector("a")).toHaveAttribute("href", "#main");
  });

  it("names the business and what it is in the main heading", () => {
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveAccessibleName(`${siteConfig.name}, ${pages.home.headingSuffix}`);
  });

  it("never skips a heading level", () => {
    const { container } = render(<HomePage />);
    const levels = [...container.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) =>
      Number(h.tagName.slice(1)),
    );
    levels.forEach((level, i) => {
      const previous = levels[i - 1] ?? 0;
      expect(
        level - previous,
        `heading ${i + 1} jumps from h${previous} to h${level}`,
      ).toBeLessThanOrEqual(1);
    });
  });

  it("puts hours, then the menu, then Find us", () => {
    const { container } = render(<HomePage />);
    const order = [...container.querySelectorAll("main > section")].map((s) =>
      s.getAttribute("aria-labelledby"),
    );
    expect(order).toEqual(["visit-heading", "menu-heading", "find-us-heading"]);
  });
});

describe("the header", () => {
  it("has no accessibility violations", async () => {
    const { container } = render(<SiteHeader />);
    await expectNoA11yViolations(container);
  });

  it("shows their tagline", () => {
    render(<SiteHeader />);
    expect(screen.getByText(siteConfig.tagline)).toBeInTheDocument();
  });
});

describe("the concept label", () => {
  it("says at the top that this is not the business's own site", () => {
    render(<SiteHeader />);
    const notice = screen.getByText(pages.concept.notice);
    expect(notice).toHaveTextContent("Not the official Homies site");
    expect(notice).toHaveTextContent("@homies.nc");
  });

  it("says it again in the footer, with links to the developer and to Homies", async () => {
    const { container } = render(<SiteFooter />);
    await expectNoA11yViolations(container);
    expect(screen.getByText(pages.concept.notice)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: pages.concept.portfolio })).toHaveAttribute(
      "href",
      conceptBy.url,
    );
    expect(screen.getByRole("link", { name: pages.visit.instagram })).toHaveAttribute(
      "href",
      siteConfig.instagram.url,
    );
  });
});

describe("the hours card", () => {
  it("has no accessibility violations", async () => {
    await renderAccessible(<VisitCard />);
  });

  it("shows the posted hours and the address, and does not claim to be open", async () => {
    await renderAccessible(<VisitCard />);
    expect(screen.getByText("Monday to Friday, 8 AM to 2 PM")).toBeInTheDocument();
    expect(screen.getByText("1324 The Plaza, Charlotte, NC")).toBeInTheDocument();
    expect(screen.queryByText(/open now/i)).not.toBeInTheDocument();
  });

  it("links Directions to a map of the address", async () => {
    await renderAccessible(<VisitCard />);
    const link = screen.getByRole("link", { name: pages.visit.directions });
    expect(link).toHaveAttribute("href", directionsUrl());
    expect(directionsUrl()).toContain("1324%20The%20Plaza");
  });
});

describe("the menu", () => {
  it("has no accessibility violations", async () => {
    await renderAccessible(<Menu sections={menu} />);
  });

  it("lists every item under its section", async () => {
    await renderAccessible(<Menu sections={menu} />);
    for (const section of menu) {
      const region = screen.getByRole("region", { name: section.name });
      expect(within(region).getAllByRole("listitem")).toHaveLength(section.items.length);
    }
  });

  it("gives each section a jump link to it", async () => {
    await renderAccessible(<Menu sections={menu} />);
    const nav = screen.getByRole("navigation", { name: pages.menu.navLabel });
    for (const section of menu) {
      const link = within(nav).getByRole("link", { name: section.shortName });
      expect(link).toHaveAttribute("href", `#${section.id}`);
      expect(document.getElementById(section.id)).not.toBeNull();
    }
  });

  it("describes each photo by its drink's name", async () => {
    await renderAccessible(<Menu sections={menu} />);
    for (const item of menu.flatMap((s) => s.items).filter((i) => i.image)) {
      expect(screen.getByRole("img", { name: item.name })).toBeInTheDocument();
    }
  });

  it("says a sold-out drink is sold out, in words, and keeps it on the menu", async () => {
    const [first, ...rest] = menu;
    if (!first?.items[0]) throw new Error("the menu has no items");
    const soldOut = {
      ...first,
      items: [{ ...first.items[0], soldOut: true }, ...first.items.slice(1)],
    };
    await renderAccessible(<Menu sections={[soldOut, ...rest]} />);
    const row = screen.getByText(first.items[0].name).closest("li");
    expect(row).not.toBeNull();
    if (row) expect(within(row).getByText(pages.menu.soldOut)).toBeInTheDocument();
  });
});

describe("Find us", () => {
  it("has no accessibility violations", async () => {
    await renderAccessible(<FindUs />);
  });

  it("lists the week: open days, then closed days", async () => {
    await renderAccessible(<FindUs />);
    expect(screen.getByText("Monday to Friday")).toBeInTheDocument();
    expect(screen.getByText("8 AM to 2 PM")).toBeInTheDocument();
    expect(screen.getByText("Saturday, Sunday")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });

  it("hides the decorative bear from screen readers", async () => {
    const { container } = await renderAccessible(<FindUs />);
    expect(container.querySelector('img[alt=""]')).not.toBeNull();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
