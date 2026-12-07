import { cn } from "@/lib/utils";

type HighlightHeadingProps = {
  id: string;
  children: string;
  className?: string;
};

/**
 * A section heading: navy words on a yellow highlight (decision D1). Yellow is
 * never text on white; behind navy it measures 7.6 to 1.
 */
export function HighlightHeading({ id, children, className }: HighlightHeadingProps) {
  return (
    <h2 id={id} className={cn("text-2xl display", className)}>
      <span className="inline-block rounded-md bg-sun px-2 py-0.5">{children}</span>
    </h2>
  );
}
