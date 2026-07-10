import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { About } from "@/components/sections/about";
import { Principal } from "@/components/sections/principal";
import { WhyChoose } from "@/components/sections/why-choose";
import { CtaBand } from "@/components/sections/cta-band";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";

const years = new Date().getFullYear() - siteConfig.meta.foundedYear;

export const metadata: Metadata = {
  title: "About Us",
  description: `The story behind ${siteConfig.name} — ${years}+ years of academic excellence, character-building and holistic education in ${siteConfig.address.city}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our Story"
        title="Nurturing confident, curious & kind learners"
        subtitle={`What began as a small neighbourhood school is today one of ${siteConfig.address.city}'s most-loved institutions — still guided by the same belief: learning should be joyful, rigorous and rooted in values.`}
        image="https://images.unsplash.com/photo-1597392582469-a697322d5c16?auto=format&fit=crop&w=2000&q=70"
        align="left"
        stats={[
          { value: `${years}+`, label: "Years of excellence" },
          { value: siteConfig.meta.studentCount, label: "Students" },
          { value: siteConfig.meta.facultyCount, label: "Expert faculty" },
        ]}
      />

      <About />

      {/* Vision & Mission */}
      <Section className="bg-secondary/40">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal
              direction="right"
              className="rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Eye className="size-6" />
              </span>
              <h2 className="mt-5 font-serif text-2xl font-bold">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                To be a school where every child becomes a confident lifelong learner — an
                empathetic, responsible global citizen prepared to lead with integrity in a
                rapidly changing world.
              </p>
            </Reveal>

            <Reveal
              direction="left"
              className="rounded-3xl border border-border bg-card p-8 shadow-soft sm:p-10"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <Target className="size-6" />
              </span>
              <h2 className="mt-5 font-serif text-2xl font-bold">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                To deliver an enriching, future-ready education that balances academic
                excellence with sports, arts and strong character — within a safe, inclusive
                and nurturing community that partners closely with every family.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Principal />

      <WhyChoose />

      <CtaBand
        eyebrow="Come see for yourself"
        title="Visit our campus"
        subtitle="Book a personal campus tour on WhatsApp and experience the Nalanda difference first-hand."
        topic="visit"
        primaryLabel="Schedule a campus visit"
        image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=70"
      />
    </>
  );
}
