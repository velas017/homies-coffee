import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

/** Everything is off limits to crawlers until indexing is switched on (decision D12). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: env.NEXT_PUBLIC_ALLOW_INDEXING
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
  };
}
