import Link from "next/link";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      <div className="bg-grain absolute inset-0 opacity-[0.15]" aria-hidden />

      <div className="container relative mx-auto py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + WhatsApp CTA */}
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/70">
              {siteConfig.description}
            </p>

            <div className="mt-6">
              <p className="text-sm font-semibold">Admissions &amp; enquiries</p>
              <p className="mb-3 text-xs text-background/60">
                The fastest way to reach us — message our admissions team directly on WhatsApp.
              </p>
              <WhatsAppButton topic="admission">Chat on WhatsApp</WhatsAppButton>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-background/70 transition-colors hover:text-background"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold">Visit us</h3>
            <ul className="mt-4 space-y-4 text-sm text-background/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                  {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="flex items-center gap-3 transition-colors hover:text-background"
                >
                  <Phone className="size-4 shrink-0 text-accent" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-background"
                >
                  <Mail className="size-4 shrink-0 text-accent" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold">School hours</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3 text-background/70">
                  <Clock className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    <span className="block font-medium text-background">{h.day}</span>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-background/15 pt-8 sm:flex-row">
          <p className="text-center text-xs text-background/60 sm:text-left">
            © {year} {siteConfig.name}. All rights reserved. Affiliated to {siteConfig.meta.board}.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full bg-background/10 text-background/80 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
