import { achievements } from "@/config/content";
import { Container } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

export function StatsBand() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 sm:py-20">
      <Container>
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-6 bg-primary" aria-hidden />
            By the numbers
          </span>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Two decades of measurable results
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {achievements.map((stat) => (
            <RevealItem
              key={stat.label}
              className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft sm:p-8"
            >
              <p className="font-serif text-4xl font-bold text-primary sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
