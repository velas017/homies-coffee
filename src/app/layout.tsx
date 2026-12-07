import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { pages } from "@/content/pages";
import { env } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";
import "@/styles/globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

/**
 * The link-preview image comes from opengraph-image.png beside this file. Do
 * not add `openGraph.images` here or on a page: an explicit list replaces the file.
 */
export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: pages.home.title,
  description: pages.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: pages.home.title,
    description: pages.home.description,
    url: "/",
    locale: "en_US",
  },
  // Hidden from search until the business owns the site (decision D12).
  robots: env.NEXT_PUBLIC_ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
