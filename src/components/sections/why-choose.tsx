import {
  FlaskConical,
  GraduationCap,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { highlights } from "@/config/content";
import { Container } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Users,
  FlaskConical,
  ShieldCheck,
};

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-foreground py-20 text-background sm:py-24">
      <div className="bg-grain absolute inset-0 opacity-[0.12]" aria-hidden />
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Why families choose us
            <span className="h-px w-6 bg-accent" aria-hidden />
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            An education built on excellence &amp; care
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-background/10 bg-background/10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => {
            const Icon = iconMap[h.icon] ?? GraduationCap;
            return (
              <RevealItem
                key={h.title}
                className="group bg-foreground p-8 transition-colors duration-300 hover:bg-primary/20"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-serif text-lg font-semibold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-background/70">
                  {h.description}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
