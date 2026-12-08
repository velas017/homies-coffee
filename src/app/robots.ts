import type { MetadataRoute } from "next";

/**
 * Crawlers may read every page, so LinkedIn, iMessage and the like can build a
 * link preview. This does not put the site in search results: the layout's
 * `noindex` tag does that job (decision D12), and a search engine can only obey
 * that tag on a page it is allowed to read.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
