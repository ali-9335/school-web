import type { Metadata } from "next";
import Image from "next/image";

import { siteConfig } from "@/config/site";
import { gallery } from "@/config/content";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Step inside ${siteConfig.name} — green campus, smart classrooms, science labs, sports grounds and the everyday moments that make school memorable.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Campus Life"
        title="A glimpse of life at Nalanda"
        subtitle="Bright classrooms, busy labs, green playgrounds and joyful faces — a look at the campus your child will call a second home."
        image="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=2000&q=70"
      />

      {/* Masonry grid */}
      <Section>
        <Container>
          <Reveal>
            <div className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
              {gallery.map((photo, i) => (
                <figure
                  key={`${photo.src}-${i}`}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl shadow-soft",
                    photo.span,
                  )}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading={i < 4 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <figcaption className="text-xs font-medium text-white">
                      <span className="rounded-full bg-white/15 px-2 py-0.5 backdrop-blur">
                        {photo.category}
                      </span>
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Campus split */}
      <Section className="bg-secondary/40 pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal direction="right" className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=70"
                alt="The well-stocked school library"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal direction="left">
              <span className="eyebrow">
                <span className="h-px w-6 bg-primary" aria-hidden />
                Step inside
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Spaces designed to spark curiosity
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Across {siteConfig.meta.campusAcres} green acres, every corner of {siteConfig.name}
                {" "}
                is built for learning and play — from light-filled classrooms and modern labs to
                sports grounds, art studios and a library children love to lose themselves in.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4">
                <Stat value={`${siteConfig.meta.campusAcres}`} label="Green acres" />
                <Stat value="30k+" label="Library titles" />
                <Stat value="100%" label="Smart classrooms" />
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="See our campus in person"
        subtitle="Book a guided campus tour on WhatsApp and experience the energy of Nalanda first-hand."
        topic="visit"
        primaryLabel="Schedule a campus visit"
        image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=70"
      />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
      <dt className="font-serif text-2xl font-bold text-primary sm:text-3xl">{value}</dt>
      <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
    </div>
  );
}
