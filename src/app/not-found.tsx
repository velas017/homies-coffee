import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: pages.notFound.title };

export default function NotFound() {
  return (
    <>
      <main id="main" className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-3xl display">{pages.notFound.heading}</h1>
        <p className="mt-3">{pages.notFound.body}</p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 font-semibold text-paper hover:underline"
        >
          {pages.notFound.link}
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
