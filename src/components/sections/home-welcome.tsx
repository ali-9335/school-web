import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Section, Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";

const points = [
  "Concept-first, activity-based CBSE curriculum",
  "Strong focus on character, sports & the arts",
  "Personal attention with a 15:1 student-teacher ratio",
];

export function HomeWelcome() {
  return (
    <Section className="bg-grain">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right" className="order-2 lg:order-1">
            <span className="eyebrow">
              <span className="h-px w-6 bg-primary" aria-hidden />
              Welcome to {siteConfig.name}
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
              A school that feels like a second home
            </h2>
            <p className="mt-5 measure text-base leading-relaxed text-muted-foreground">
              For over {new Date().getFullYear() - siteConfig.meta.foundedYear} years,
              {" "}
              {siteConfig.name} has nurtured confident, curious and kind young people.
              We blend academic rigour with sports, arts and life skills — so every
              child discovers not just what they can do, but who they can become.
            </p>

            <ul className="mt-7 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="size-3.5" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/about">
                  Our story
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/academics">Explore academics</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal direction="left" className="order-1 lg:order-2">
            <div className="relative">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=70"
                  alt="Students learning together in a bright classroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-card px-5 py-4 shadow-lift sm:left-8">
                <div className="flex size-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Star className="size-5 fill-accent" />
                </div>
                <div>
                  <p className="font-serif text-xl font-bold leading-none">
                    {siteConfig.meta.rating} / 5
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {siteConfig.meta.reviewCount}+ happy parents
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
