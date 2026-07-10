import Image from "next/image";
import {
  Compass,
  Lightbulb,
  Sprout,
  type LucideIcon,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { values } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  Sprout,
  Compass,
  Lightbulb,
};

export function About() {
  return (
    <Section id="about" className="bg-grain">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <Reveal direction="right" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=70"
                alt="Students engaged in a lively classroom session"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 hidden w-44 overflow-hidden rounded-2xl border-4 border-background shadow-lift sm:block lg:-left-8">
              <div className="relative aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=400&q=70"
                  alt="A student conducting a science experiment"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Years badge */}
            <div className="absolute -right-3 top-6 flex flex-col items-center rounded-2xl bg-primary px-5 py-4 text-center text-primary-foreground shadow-lift lg:-right-6">
              <span className="font-serif text-3xl font-bold leading-none">
                {new Date().getFullYear() - siteConfig.meta.foundedYear}+
              </span>
              <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-wider text-primary-foreground/80">
                Years of
                <br />
                excellence
              </span>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="Our Story"
              title={
                <>
                  Rooted in values,
                  <br className="hidden sm:block" /> built for the future
                </>
              }
              subtitle={`Since ${siteConfig.meta.foundedYear}, ${siteConfig.name} has grown from a small neighbourhood school into one of ${siteConfig.address.city}'s most-loved institutions — guided by one belief: every child can shine when learning is joyful, rigorous and rooted in strong values.`}
            />

            <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-1">
              {values.map((v) => {
                const Icon = iconMap[v.icon] ?? Sprout;
                return (
                  <RevealItem
                    key={v.title}
                    className="group flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold">{v.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {v.text}
                      </p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </Container>
    </Section>
  );
}
