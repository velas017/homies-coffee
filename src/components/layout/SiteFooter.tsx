import { pages } from "@/content/pages";

export function SiteFooter() {
  return (
    <footer className="px-4 py-8 text-center text-sm text-navy-soft">
      <p>{pages.footer}</p>
    </footer>
  );
}
