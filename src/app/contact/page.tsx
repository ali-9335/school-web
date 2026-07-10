import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";

import { siteConfig, getWhatsAppLink } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Faq } from "@/components/sections/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact & Admissions Office",
  description: `Visit ${siteConfig.name} in ${siteConfig.address.city}, or reach our admissions team instantly on WhatsApp for enquiries, prospectus and campus visits. Find our address, hours and map here.`,
  alternates: { canonical: "/contact" },
};

const socials = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: Facebook },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
];

export default function ContactPage() {
  const { address, contact, hours } = siteConfig;

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in Touch"
        title="We'd love to hear from you"
        subtitle="The quickest way to enquire about admissions, request a prospectus or book a campus visit is a quick WhatsApp message — our team replies within hours."
        image="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=70"
      />

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: primary WhatsApp card + details */}
            <div className="flex flex-col gap-6">
              <Reveal className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[#13234a] p-8 text-primary-foreground shadow-card">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                  <WhatsAppIcon className="size-6" />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-bold">Chat with our admissions team</h2>
                <p className="mt-2 max-w-sm text-sm text-primary-foreground/80">
                  Admission enquiries, fee structure, transport routes or a campus visit —
                  send a message and we&apos;ll help you right away.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton topic="admission" size="lg">
                    Enquire now
                  </WhatsAppButton>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
                  >
                    <a href={getWhatsAppLink("visit")} target="_blank" rel="noopener noreferrer">
                      Book a campus visit
                    </a>
                  </Button>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 sm:grid-cols-2">
                <InfoCard icon={<Phone className="size-5" />} title="Call us">
                  <a href={`tel:${contact.phoneHref}`} className="hover:text-primary">
                    {contact.phoneDisplay}
                  </a>
                  <span className="mt-1 block text-xs">
                    Admissions: {contact.admissionsLine}
                  </span>
                </InfoCard>
                <InfoCard icon={<Mail className="size-5" />} title="Email">
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-primary">
                    {contact.email}
                  </a>
                </InfoCard>
                <InfoCard icon={<MapPin className="size-5" />} title="Find us">
                  {address.line1}, {address.line2}
                  <br />
                  {address.city}, {address.state} {address.postalCode}
                </InfoCard>
                <InfoCard icon={<Clock className="size-5" />} title="School & office hours">
                  {hours.map((h) => (
                    <span key={h.day} className="block">
                      <span className="font-medium text-foreground">{h.day}:</span> {h.time}
                    </span>
                  ))}
                </InfoCard>
              </Reveal>

              {/* Social */}
              <Reveal className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground">Follow us</span>
                {socials.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-4" />
                  </Link>
                ))}
              </Reveal>
            </div>

            {/* Right: map */}
            <Reveal direction="left" className="overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title={`Map showing ${siteConfig.name}`}
                src={address.mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full grayscale-[0.15]"
                allowFullScreen
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Faq />
      <FaqJsonLd />

      <div className="pb-4" aria-hidden />
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-3 font-serif text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
