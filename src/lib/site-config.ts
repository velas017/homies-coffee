import type { WeeklyHours } from "@/lib/hours";

/**
 * SINGLE SOURCE OF TRUTH for the business's identity, address, hours and
 * socials. Hard-coding any of these in a component is a bug (CLAUDE.md §3).
 *
 * Every value here was supplied by the developer or read from the business's
 * own Instagram bio on 2026-12-07. The address and the days may change: their
 * post of 2026-11-29 says they are looking for an indoor spot.
 */
const hours: WeeklyHours = { days: [1, 2, 3, 4, 5], opens: "08:00", closes: "14:00" };

export const siteConfig = {
  name: "Homies",
  /** Their words, from the Instagram bio. */
  tagline: "come kick it with the homies",
  descriptor: "coffee & matcha cart",
  address: {
    street: "1324 The Plaza",
    city: "Charlotte",
    region: "NC",
    // TODO(owner): the ZIP code. It is not in the bio, so it is left out.
  },
  hours,
  timeZone: "America/New_York",
  instagram: {
    handle: "homies.nc",
    url: "https://www.instagram.com/homies.nc/",
  },
} as const;

/**
 * Who made this site. Homies did not: it is a concept the developer pitched to
 * them and shows in a portfolio with their permission (2026-12-08). The page
 * says so, because nobody is keeping its hours and address current.
 */
export const conceptBy = {
  name: "Edar Velasquez",
  url: "https://velasanothercoder.com",
} as const;

/** "1324 The Plaza, Charlotte, NC" */
export function fullAddress(): string {
  const { street, city, region } = siteConfig.address;
  return `${street}, ${city}, ${region}`;
}

/** "Charlotte, NC" */
export function cityAndRegion(): string {
  return `${siteConfig.address.city}, ${siteConfig.address.region}`;
}

/**
 * A Google Maps directions link. On a phone it opens the maps app when one is
 * installed, and the web map otherwise, with the visitor's location as the start.
 */
export function directionsUrl(): string {
  const destination = encodeURIComponent(fullAddress());
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}
