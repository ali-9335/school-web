import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Brand logo. Replace the SVG mark with the client's logo asset
 * (or an <Image>) when customising. The text reads from siteConfig.
 */
export function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("group flex items-center gap-2.5", className)}
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
          <path
            d="M12 3 2 7.5 12 12l8-3.6V14h2V7.5L12 3Z"
            fill="currentColor"
          />
          <path
            d="M6 11.2v3.6c0 1.7 2.7 3.2 6 3.2s6-1.5 6-3.2v-3.6l-6 2.7-6-2.7Z"
            fill="currentColor"
            opacity=".55"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-lg font-bold tracking-tight",
            invert ? "text-white" : "text-foreground",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "text-[0.65rem] font-medium uppercase tracking-[0.18em]",
            invert ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
