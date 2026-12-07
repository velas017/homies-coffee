import { menuSchema, type MenuSection } from "@/lib/menu/model";

/**
 * The menu. Read from references/menu-photo.jpg on 2026-12-07 and approved by
 * the developer the same day (decision D3: "Yes, use it as written").
 *
 * Until the owners' editor exists (phase 2), this file is the only place the
 * menu is changed. Prices are in cents. Wording follows the printed menu,
 * including its two spellings, "creamtop" and "cream top".
 *
 * Differences from the print, both approved:
 * - Prices are shown with two decimals ("$6.50", printed "$6.5").
 * - "milk: regular - oat (+.5)" is listed as "Oat milk", under "Milk and add-ons".
 */
const menuContent: MenuSection[] = [
  {
    id: "specialty-drinks",
    name: "Specialty Drinks",
    shortName: "Specialty",
    sizes: ["12 oz", "16 oz"],
    sizeNote: "Iced, 12 oz / 16 oz",
    kind: "drink",
    items: [
      {
        id: "white-peppermint-mocha",
        name: "White Peppermint Mocha",
        description:
          "latte, white chocolate syrup, peppermint extract, peppermint creamtop",
        prices: [650, 750],
        image: "white-peppermint-mocha",
        soldOut: false,
      },
      {
        id: "toasted-marshmallow-latte",
        name: "Toasted Marshmallow Latte",
        description: "latte, honey, cinnamon, homemade marshmallow fluff, toasted",
        prices: [750, 850],
        image: "toasted-marshmallow-latte",
        soldOut: false,
      },
      {
        id: "toasted-marshmallow-matcha",
        name: "Toasted Marshmallow Matcha",
        description: "matcha latte, honey, cinnamon, homemade marshmallow fluff, toasted",
        prices: [800, 900],
        image: "toasted-marshmallow-matcha",
        soldOut: false,
      },
      {
        id: "christmas-cookie-matcha",
        name: "Christmas Cookie Matcha",
        description:
          "matcha latte, almond extract, vanilla bean syrup, creamtop and sprinkles",
        prices: [650, 750],
        image: "christmas-cookie-matcha",
        soldOut: false,
      },
      {
        id: "cozy-maple-latte",
        name: "Cozy Maple Latte",
        description: "latte, maple syrup, classic cream top, cinnamon",
        prices: [600, 700],
        image: "cozy-maple-latte",
        soldOut: false,
      },
    ],
  },
  {
    id: "classic-drinks",
    name: "Classic Drinks",
    shortName: "Classic",
    sizes: ["Small", "Large"],
    sizeNote: "Small / Large",
    kind: "drink",
    items: [
      {
        id: "double-espresso",
        name: "Double Espresso",
        description: null,
        prices: [350],
        image: null,
        soldOut: false,
      },
      {
        id: "americano",
        name: "Americano",
        description: null,
        prices: [450, 475],
        image: null,
        soldOut: false,
      },
      {
        id: "cortado",
        name: "Cortado",
        description: null,
        prices: [450],
        image: null,
        soldOut: false,
      },
      {
        id: "latte",
        name: "Latte",
        description: null,
        prices: [500, 600],
        image: null,
        soldOut: false,
      },
      {
        id: "cappuccino",
        name: "Cappuccino",
        description: null,
        prices: [475, 575],
        image: null,
        soldOut: false,
      },
      {
        id: "flat-white",
        name: "Flat White",
        description: null,
        prices: [475, 575],
        image: null,
        soldOut: false,
      },
      {
        id: "classic-matcha-latte",
        name: "Classic Matcha Latte",
        description: null,
        prices: [550, 650],
        image: null,
        soldOut: false,
      },
    ],
  },
  {
    id: "milk-and-add-ons",
    name: "Milk and add-ons",
    shortName: "Add-ons",
    sizes: null,
    sizeNote: null,
    kind: "extra",
    items: [
      {
        id: "oat-milk",
        name: "Oat milk",
        description: null,
        prices: [50],
        image: null,
        soldOut: false,
      },
      {
        id: "vanilla-bean-syrup",
        name: "House Made Vanilla Bean Syrup",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
      {
        id: "pumpkin-butter",
        name: "House Made Pumpkin Butter",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
      {
        id: "chocolate-syrup",
        name: "Chocolate Syrup",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
      {
        id: "honey",
        name: "Honey",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
      {
        id: "maple",
        name: "Maple",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
      {
        id: "cream-top",
        name: "Cream top",
        description: null,
        prices: [75],
        image: null,
        soldOut: false,
      },
    ],
  },
];

/** Validated at load, so a slip in this file fails the build instead of the page. */
export const menu: MenuSection[] = menuSchema.parse(menuContent);
