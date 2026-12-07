import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HighlightHeading } from "@/components/ui/HighlightHeading";
import { brandImages } from "@/content/images";
import { pages } from "@/content/pages";
import { weekRows } from "@/lib/hours";
import { directionsUrl, fullAddress, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * The address and the full week of hours, repeated where someone who scrolled
 * the whole menu ends up. A bear sits over the bottom edge, the way the art
 * overlaps in their posts. Location is an address and a Directions button, with
 * no embedded map (decision D9).
 */
export function FindUs({ className }: { className?: string }) {
  const { bearWinter } = brandImages;
  return (
    <section
      aria-labelledby="find-us-heading"
      className={cn(
        "border-t-2 border-navy px-4 py-6 lg:rounded-3xl lg:border-2",
        className,
      )}
    >
      <HighlightHeading id="find-us-heading">{pages.findUs.heading}</HighlightHeading>
      <address className="mt-3 font-semibold not-italic">{fullAddress()}</address>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        {weekRows(siteConfig.hours).map((row) => (
          <div key={row.days} className="contents">
            <dt>{row.days}</dt>
            <dd className="tabular-nums">{row.hours}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="flex flex-col items-start gap-2">
          <ButtonLink href={directionsUrl()}>{pages.visit.directions}</ButtonLink>
          <ButtonLink href={siteConfig.instagram.url} variant="outline">
            {pages.visit.instagram}
          </ButtonLink>
        </div>
        <Image
          src={bearWinter.src}
          width={bearWinter.width}
          height={bearWinter.height}
          alt=""
          sizes="112px"
          className="-mb-3 h-auto w-28 shrink-0"
        />
      </div>
    </section>
  );
}
