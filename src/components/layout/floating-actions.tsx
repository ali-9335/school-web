"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CallNowPortal } from "@/components/layout/call-now-portal";

export function FloatingActions() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Right-side stacked floating buttons */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showTop ? (
            <motion.button
              key="top"
              type="button"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex size-11 items-center justify-center rounded-full bg-foreground text-background shadow-card transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="size-5" />
            </motion.button>
          ) : null}
        </AnimatePresence>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:-translate-y-0.5"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
          <WhatsAppIcon className="relative size-7" />
        </a>
      </div>

      {/* Mobile-only sticky Call Now bar rendered via portal to avoid ancestor transform issues */}
      <CallNowPortal />
    </>
  );
}
