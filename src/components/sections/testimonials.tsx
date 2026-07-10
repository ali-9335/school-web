import Image from "next/image";
import { Quote, Star } from "lucide-react";

import { testimonials } from "@/config/content";
import { siteConfig } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < rating ? "size-4 fill-accent text-accent" : "size-4 text-muted-foreground/30"
          }
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" className="bg-secondary/40">
      <Container>
        <SectionHeader
          eyebrow="Parent & Student Voices"
          title="Trusted by families across the city"
          subtitle="From first-day nerves to graduation day, our community shares what makes Nalanda feel like home."
        />

        {/* Rating summary */}
        <Reveal className="mx-auto mt-8 flex w-fit items-center gap-4 rounded-full bg-card px-6 py-3 shadow-soft">
          <Stars rating={5} />
          <span className="text-sm">
            <strong className="font-semibold">{siteConfig.meta.rating}</strong>
            <span className="text-muted-foreground"> · {siteConfig.meta.reviewCount}+ parent reviews</span>
          </span>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <RevealItem
              key={t.name}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <Quote className="size-8 text-accent/40" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
                {t.quote}
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <div className="mt-3">
                <Stars rating={t.rating} />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
