import { MenuItemRow } from "@/components/sections/MenuItemRow";
import { HighlightHeading } from "@/components/ui/HighlightHeading";
import { pages } from "@/content/pages";
import type { MenuSection } from "@/lib/menu/model";
import { cn } from "@/lib/utils";

type MenuProps = {
  sections: MenuSection[];
  className?: string;
};

/**
 * The whole menu in one long list, with jump buttons that stay on screen
 * (decision D7). The buttons are plain links to each section, so they work
 * without JavaScript and by keyboard.
 */
export function Menu({ sections, className }: MenuProps) {
  return (
    <section
      aria-labelledby="menu-heading"
      className={cn("px-4 pt-5 pb-8 lg:px-0", className)}
    >
      <HighlightHeading id="menu-heading">{pages.menu.heading}</HighlightHeading>

      <nav
        aria-label={pages.menu.navLabel}
        className="sticky top-0 z-10 -mx-4 bg-paper px-4 py-2 lg:mx-0 lg:px-0"
      >
        <ul className="grid auto-cols-fr grid-flow-col gap-2 lg:auto-cols-max">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex min-h-11 items-center justify-center rounded-full border-2 border-navy px-3 text-center font-semibold hover:underline lg:px-5"
              >
                {section.shortName}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-2 space-y-8">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-1">
              <h3 id={`${section.id}-heading`} className="text-xl display">
                {section.name}
              </h3>
              {section.sizeNote ? <p className="text-sm">{section.sizeNote}</p> : null}
            </div>
            <ul className="divide-y divide-rule">
              {section.items.map((item) => (
                <MenuItemRow key={item.id} item={item} section={section} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
