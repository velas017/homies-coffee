import type { MenuItem, MenuSection } from "@/lib/menu/model";

/** 650 becomes "$6.50". */
export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

/** What sighted visitors read: "$6.50 / $7.50", "$3.50" or "+$0.75". */
export function priceText(item: MenuItem, section: MenuSection): string {
  const prices = item.prices.map(formatPrice).join(" / ");
  return section.kind === "extra" ? `+${prices}` : prices;
}

/**
 * What a screen reader says. The sizes sit in the section's header, away from
 * each price, so two prices are spoken with their sizes: "12 oz $6.50, 16 oz $7.50".
 */
export function priceSpoken(item: MenuItem, section: MenuSection): string {
  const [first, second] = item.prices;
  if (first === undefined) return "";
  if (section.kind === "extra") return `adds ${formatPrice(first)}`;
  if (second === undefined || !section.sizes) return formatPrice(first);
  return `${section.sizes[0]} ${formatPrice(first)}, ${section.sizes[1]} ${formatPrice(second)}`;
}
