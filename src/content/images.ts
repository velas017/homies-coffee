/**
 * Every image the site shows. Components take an entry from here and never a
 * bare path, so each image has its real size and a description in one place.
 *
 * All of these are crops of the developer's reference images (references/),
 * used for the private demo only. Before the site is public the owners supply
 * original artwork and photos they have the rights to (CLAUDE.md §2, phase 4).
 */
export type SiteImage = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
};

export const brandImages = {
  /** Three bears behind the name. A 695px screenshot crop: sharp at header size only. */
  logo: { src: "/images/brand/homies-logo.png", width: 695, height: 361 },
  /** The scarf bear from their 2026-11-29 post, standing in for mascot art. */
  bearWinter: { src: "/images/brand/bear-winter.png", width: 580, height: 600 },
} as const satisfies Record<string, SiteImage>;

/** Product photos, keyed by the `image` field of a menu item. About 100px wide: soft. */
export const menuImages: Record<string, SiteImage> = {
  "white-peppermint-mocha": {
    src: "/images/menu/white-peppermint-mocha.jpg",
    width: 100,
    height: 125,
  },
  "toasted-marshmallow-latte": {
    src: "/images/menu/toasted-marshmallow-latte.jpg",
    width: 100,
    height: 125,
  },
  "toasted-marshmallow-matcha": {
    src: "/images/menu/toasted-marshmallow-matcha.jpg",
    width: 100,
    height: 125,
  },
  "christmas-cookie-matcha": {
    src: "/images/menu/christmas-cookie-matcha.jpg",
    width: 100,
    height: 125,
  },
  "cozy-maple-latte": {
    src: "/images/menu/cozy-maple-latte.jpg",
    width: 100,
    height: 125,
  },
};
