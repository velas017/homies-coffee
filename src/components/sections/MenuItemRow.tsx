import Image from "next/image";
import { menuImages } from "@/content/images";
import { pages } from "@/content/pages";
import { priceSpoken, priceText } from "@/lib/menu/format";
import type { MenuItem, MenuSection } from "@/lib/menu/model";
import { cn } from "@/lib/utils";

type MenuItemRowProps = {
  item: MenuItem;
  section: MenuSection;
};

/**
 * One line of the menu, laid out like their printed one: a small photo where
 * the drink has one, the name, what is in it, and the price on the right
 * (decision D6). A sold-out drink stays on the menu and says so in words
 * (decision D8).
 */
export function MenuItemRow({ item, section }: MenuItemRowProps) {
  const photo = item.image ? menuImages[item.image] : undefined;
  return (
    <li className="flex items-start gap-3 py-3">
      {photo ? (
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={item.name}
          sizes="56px"
          className="h-[4.5rem] w-14 shrink-0 rounded-xl bg-mist object-cover"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p
            className={cn(
              "min-w-0 leading-snug font-semibold [overflow-wrap:anywhere]",
              item.soldOut && "text-navy-soft",
            )}
          >
            {item.name}
          </p>
          <p className="shrink-0 font-semibold tabular-nums">
            <span aria-hidden="true">{priceText(item, section)}</span>
            <span className="sr-only">{priceSpoken(item, section)}</span>
          </p>
        </div>
        {item.description ? (
          <p className="text-sm text-navy-soft">{item.description}</p>
        ) : null}
        {item.soldOut ? (
          <p className="mt-1 inline-block rounded-full border border-navy px-2 text-xs font-semibold">
            {pages.menu.soldOut}
          </p>
        ) : null}
      </div>
    </li>
  );
}
