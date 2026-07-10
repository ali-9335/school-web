"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Logo } from "@/components/layout/logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border/70 bg-background/85 shadow-soft backdrop-blur-lg"
            : "bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="container mx-auto flex h-16 items-center justify-between gap-4 lg:h-20"
        >
          <Logo invert={!scrolled} />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      scrolled
                        ? active
                          ? "text-primary"
                          : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                        : active
                          ? "text-white"
                          : "text-white/85 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        className={cn(
                          "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
                          scrolled ? "bg-primary" : "bg-accent",
                        )}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <Button
              asChild
              variant={scrolled ? "ghost" : "outline"}
              size="sm"
              className={cn(
                !scrolled &&
                  "border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white",
              )}
            >
              <a href={`tel:${siteConfig.contact.phoneHref}`}>
                <Phone className="size-4" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </Button>
            <WhatsAppButton topic="admission" size="sm" showIcon={false}>
              Apply Now
            </WhatsAppButton>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-xl transition-colors lg:hidden",
              scrolled
                ? "text-foreground hover:bg-secondary"
                : "text-white hover:bg-white/10",
            )}
          >
            <Menu className="size-6" />
          </button>
        </nav>
      </header>

      {/* Mobile menu — rendered OUTSIDE <header> on purpose. When scrolled,
          the header uses backdrop-blur, and an ancestor with backdrop-filter
          becomes the containing block for position:fixed children, which would
          trap this overlay inside the short header bar. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-background p-6 shadow-lift"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center rounded-xl text-foreground hover:bg-secondary"
                >
                  <X className="size-6" />
                </button>
              </div>

              <ul className="mt-8 flex flex-col gap-1">
                {siteConfig.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-secondary",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Button asChild variant="outline">
                  <a href={`tel:${siteConfig.contact.phoneHref}`}>
                    <Phone className="size-4" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </Button>
                <WhatsAppButton topic="admission" onClick={() => setOpen(false)}>
                  Apply Now
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
