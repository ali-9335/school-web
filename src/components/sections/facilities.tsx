import {
  BookOpen,
  Bus,
  Dumbbell,
  FlaskConical,
  Monitor,
  Palette,
  type LucideIcon,
} from "lucide-react";

import { facilities } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  FlaskConical,
  Monitor,
  Dumbbell,
  Palette,
  Bus,
};

export function Facilities() {
  return (
    <Section id="facilities">
      <Container>
        <SectionHeader
          eyebrow="Campus & Facilities"
          title="A campus designed for discovery"
          subtitle="Twelve green acres of purpose-built spaces where children learn, play, create and grow with confidence."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => {
            const Icon = iconMap[f.icon] ?? BookOpen;
            return (
              <RevealItem
                key={f.title}
                className="group rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-serif text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.description}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
