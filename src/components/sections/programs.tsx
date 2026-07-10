import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { programs } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

interface ProgramsProps {
  /** Hide the bottom "View academics" button (e.g. on the academics page). */
  showCta?: boolean;
}

export function Programs({ showCta = true }: ProgramsProps) {
  return (
    <Section id="programs">
      <Container>
        <SectionHeader
          eyebrow="Academic Programs"
          title="A pathway for every stage of childhood"
          subtitle="From the first day of nursery to the final board exam, our programs grow with your child — challenging, supporting and inspiring at every step."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <RevealItem
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
                {program.badge ? (
                  <Badge variant="accent" className="absolute left-3 top-3 shadow-soft">
                    {program.badge}
                  </Badge>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-semibold leading-tight">
                  {program.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {program.ageRange}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {program.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                      <Check className="size-3.5 shrink-0 text-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {showCta ? (
          <Reveal className="mt-12 flex justify-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/academics">
                View academics in detail
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
