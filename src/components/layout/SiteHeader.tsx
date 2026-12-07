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
    <header className="px-4 pt-5 text-center">
      <h1>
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
      <p className="mt-1 text-sm">{siteConfig.tagline}</p>
    </header>
  );
}
