"use client";

import React from "react";
import { createPortal } from "react-dom";
import { Phone } from "lucide-react";

import { siteConfig } from "@/config/site";

export function CallNowPortal() {
  const [mounted, setMounted] = React.useState(false);
  const [offset, setOffset] = React.useState(0);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Move the bar up when the footer is visible to avoid overlap/clipping.
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    let raf = 0;

    const update = () => {
      const footer = document.querySelector("footer");
      if (!footer) {
        setOffset(0);
        return;
      }

      const rect = footer.getBoundingClientRect();
      const overlap = Math.max(0, window.innerHeight - rect.top);
      setOffset(overlap);
    };

    const handler = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  if (!mounted) return null;

  const bottomValue = `calc(${offset}px + env(safe-area-inset-bottom, 0px))`;

  return createPortal(
    <a
      href={`tel:${siteConfig.contact.phoneHref}`}
      // Use inline style to combine footer offset and safe-area inset
      style={{ bottom: bottomValue }}
      className="fixed inset-x-0 z-40 flex items-center justify-center gap-2 bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.35)] sm:hidden"
    >
      <Phone className="size-4" />
      Call Now — {siteConfig.contact.phoneDisplay}
    </a>,
    document.body
  );
}

export default CallNowPortal;
