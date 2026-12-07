import { pages } from "@/content/pages";

/** First focusable element on the page; visible only when focused. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-navy font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:px-5"
    >
      {pages.skipLink}
    </a>
  );
}
