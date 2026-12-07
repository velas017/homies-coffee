import { ButtonLink } from "@/components/ui/ButtonLink";
import { pages } from "@/content/pages";
import { hoursSummary } from "@/lib/hours";
import { directionsUrl, fullAddress, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * The first thing on the page: when the cart is open and where it is.
 *
 * Phase 1 shows the posted hours and points to Instagram for the day's changes.
 * It does not say "Open now": the owners cannot yet mark a day closed, and a
 * status worked out from the hours alone would be wrong on a day they stayed
 * home (decision D5).
 */
export function VisitCard({ className }: { className?: string }) {
  return (
    <section
      aria-labelledby="visit-heading"
      className={cn("mx-4 rounded-3xl border-2 border-navy p-4 lg:mx-0", className)}
    >
      <h2 id="visit-heading" className="sr-only">
        {pages.visit.heading}
      </h2>
      <p className="text-xl display">{hoursSummary(siteConfig.hours)}</p>
      <p className="mt-1 text-sm">{pages.visit.updates}</p>
      <address className="mt-3 font-semibold not-italic">{fullAddress()}</address>
      <div className="mt-3 flex flex-wrap gap-2">
        <ButtonLink href={directionsUrl()}>{pages.visit.directions}</ButtonLink>
        <ButtonLink href={siteConfig.instagram.url} variant="outline">
          {pages.visit.instagramShort}
        </ButtonLink>
      </div>
    </section>
  );
}
