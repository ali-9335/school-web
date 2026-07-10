import Image from "next/image";
import { Quote } from "lucide-react";

import { principal } from "@/config/content";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";

export function Principal() {
  return (
    <Section id="principal" className="overflow-hidden">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text */}
          <Reveal direction="left" className="order-2 lg:order-1">
            <span className="eyebrow">
              <span className="h-px w-6 bg-primary" aria-hidden />
              Message from the Principal
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              {principal.name}
            </h2>
            <p className="mt-1 text-sm font-medium uppercase tracking-wider text-primary">
              {principal.role}
            </p>

            <figure className="mt-6 rounded-2xl border-l-4 border-accent bg-secondary/50 p-6">
              <Quote className="size-7 text-accent" />
              <blockquote className="mt-3 font-serif text-xl italic leading-relaxed text-foreground">
                &ldquo;{principal.quote}&rdquo;
              </blockquote>
            </figure>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {principal.bio}
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4">
              {principal.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm"
                >
                  <dt className="font-serif text-2xl font-bold text-primary sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Image */}
          <Reveal direction="right" className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-primary/10" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card">
                <Image
                  src={principal.image}
                  alt={`${principal.name}, ${principal.role}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
