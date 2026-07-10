import { admissionSteps } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function AdmissionProcess() {
  return (
    <Section id="process">
      <Container>
        <SectionHeader
          eyebrow="How to Apply"
          title="A simple, four-step admission journey"
          subtitle="We've made joining Nalanda warm and straightforward. No long forms — just a quick conversation to get started."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {admissionSteps.map((step) => (
            <RevealItem
              key={step.step}
              className="relative flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="font-serif text-5xl font-bold text-primary/15">
                {step.step}
              </span>
              <h3 className="mt-3 font-serif text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
