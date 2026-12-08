import { hoursSummary } from "@/lib/hours";
import { cityAndRegion, conceptBy, fullAddress, siteConfig } from "@/lib/site-config";

/**
 * Page titles and every line of interface copy. Words that describe the
 * business come from site-config and from their own bio; nothing here states a
 * fact about Homies that they have not published.
 */
export const pages = {
  home: {
    /** At most 55 characters. */
    title: `${siteConfig.name} | Coffee & matcha cart in ${cityAndRegion()}`,
    /** 120 to 160 characters. */
    description: `${siteConfig.name} is a coffee and matcha cart at ${fullAddress()}. See the menu and prices. Open ${hoursSummary(siteConfig.hours)}.`,
    /** Read after the logo by screen readers, completing the page's main heading. */
    headingSuffix: `${siteConfig.descriptor} in ${cityAndRegion()}`,
  },
  visit: {
    heading: "Hours and location",
    /** Phase 1 points to Instagram for the day's changes (decision D5). */
    updates: "Today’s updates are on Instagram.",
    directions: "Directions",
    /** In the hours card, right after the sentence that names Instagram. */
    instagramShort: "Instagram",
    instagram: `@${siteConfig.instagram.handle} on Instagram`,
  },
  menu: {
    heading: "Menu",
    navLabel: "Menu sections",
    soldOut: "Sold out today",
  },
  findUs: {
    heading: "Find us",
    hoursLabel: "Hours",
  },
  /** Shown at the top and in the footer of every page (2026-12-08). */
  concept: {
    notice: `Concept site by ${conceptBy.name}. Not the official ${siteConfig.name} site. Current hours are on @${siteConfig.instagram.handle}.`,
    portfolio: `${conceptBy.name}’s portfolio`,
  },
  footer: `${siteConfig.name} · ${siteConfig.descriptor} · ${cityAndRegion()}`,
  skipLink: "Skip to the menu",
  notFound: {
    title: "Page not found",
    heading: "That page is not here",
    body: "The menu, hours and address are all on the home page.",
    link: "Go to the menu",
  },
} as const;
