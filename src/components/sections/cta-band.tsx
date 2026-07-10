import Image from "next/image";
import { Phone } from "lucide-react";

import { siteConfig, type WhatsAppTopic } from "@/config/site";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/animations/reveal";

interface CtaBandProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  /** WhatsApp message topic for the primary button. */
  topic?: WhatsAppTopic | string;
  primaryLabel?: string;
  /** Background image URL (Unsplash or local). */
  image?: string;
}

/**
 * Full-width call-to-action band with a WhatsApp primary action and a
 * Call-Now fallback. Reused at the foot of most pages so visitors always
 * have a clear, frictionless way to get in touch — no forms involved.
 */
export function CtaBand({
  eyebrow = "Admissions Open",
  title,
  subtitle,
  topic = "admission",
  primaryLabel = "Enquire on WhatsApp",
  image = "https://images.unsplash.com/photo-1597392582469-a697322d5c16?auto=format&fit=crop&w=2000&q=70",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-primary/90 mix-blend-multiply" aria-hidden />
      <div className="absolute inset-0 bg-foreground/65" aria-hidden />

      <Container>
        <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-6 bg-accent" aria-hidden />
            {eyebrow}
            <span className="h-px w-6 bg-accent" aria-hidden />
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
              {subtitle}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton topic={topic} size="lg">
              {primaryLabel}
            </WhatsAppButton>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <a href={`tel:${siteConfig.contact.phoneHref}`}>
                <Phone className="size-4" />
                Call {siteConfig.contact.phoneDisplay}
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
