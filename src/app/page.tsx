import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { FindUs } from "@/components/sections/FindUs";
import { Menu } from "@/components/sections/Menu";
import { VisitCard } from "@/components/sections/VisitCard";
import { menu } from "@/content/menu";

/**
 * The whole site is this one page: hours and address, then the menu, then where
 * to find the cart (decision D4). On a phone they stack in that order. From
 * 1024px the hours and Find us sit in a left column and the menu on the right.
 */
export default function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        className="mx-auto mt-4 max-w-5xl lg:grid lg:grid-cols-[20rem_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6 lg:px-6 lg:pt-4"
      >
        <VisitCard className="lg:col-start-1 lg:row-start-1" />
        <Menu
          sections={menu}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-0"
        />
        <FindUs className="lg:col-start-1 lg:row-start-2 lg:self-start" />
      </main>
      <SiteFooter />
    </>
  );
}
