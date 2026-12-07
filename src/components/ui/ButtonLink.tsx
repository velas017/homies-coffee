import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-full px-5 text-center font-semibold hover:underline";

const variants = {
  /** Navy fill: kept for the one main action in a block. */
  primary: "bg-navy text-paper",
  outline: "border-2 border-navy bg-paper text-navy",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
};

/**
 * A link to another site, drawn as a button at least 44px tall. It opens in the
 * same tab, so it needs no "opens in a new tab" notice.
 */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: ButtonLinkProps) {
  return (
    <a href={href} className={cn(base, variants[variant], className)}>
      {children}
    </a>
  );
}
