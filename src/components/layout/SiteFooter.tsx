import { pages } from "@/content/pages";
import { conceptBy, siteConfig } from "@/lib/site-config";

const link =
  "inline-flex min-h-11 items-center px-2 font-semibold text-navy underline underline-offset-4";

/**
 * Ends every page by saying whose work it is: a concept by the developer, not
 * the business's own site, with a way to reach each of them.
 */
export function SiteFooter() {
  return (
    <footer className="px-4 py-8 text-center text-sm text-navy-soft">
      <p>{pages.footer}</p>
      <p className="mt-3">{pages.concept.notice}</p>
      <p className="mt-1 flex flex-wrap justify-center gap-x-4">
        <a href={conceptBy.url} className={link}>
          {pages.concept.portfolio}
        </a>
        <a href={siteConfig.instagram.url} className={link}>
          {pages.visit.instagram}
        </a>
      </p>
    </footer>
  );
}
