import Image from "next/image";
import { brandImages } from "@/content/images";
import { pages } from "@/content/pages";
import { siteConfig } from "@/lib/site-config";

/**
 * Their logo leads the page on white, centered, the way it leads their printed
 * menu. The logo is the page's one h1; the words after it are for screen
 * readers and search engines.
 */
export function SiteHeader() {
  const { logo } = brandImages;
  return (
    <header className="text-center">
      <p className="border-b border-rule bg-mist px-4 py-2 text-xs">
        {pages.concept.notice}
      </p>
      <h1 className="px-4 pt-5">
        <Image
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={siteConfig.name}
          preload
          sizes="(min-width: 1024px) 231px, 185px"
          className="mx-auto h-24 w-auto lg:h-30"
        />
        <span className="sr-only">, {pages.home.headingSuffix}</span>
      </h1>
      <p className="mt-1 px-4 text-sm">{siteConfig.tagline}</p>
    </header>
  );
}
