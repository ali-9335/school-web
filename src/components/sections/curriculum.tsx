"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { curriculum } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { cn } from "@/lib/utils";

export function Curriculum() {
  const [active, setActive] = React.useState(curriculum[0]!.id);
  const activeStream = curriculum.find((c) => c.id === active) ?? curriculum[0]!;

  return (
    <Section id="curriculum" className="bg-secondary/40">
      <Container>
        <SectionHeader
          eyebrow="The Curriculum"
          title="A curriculum that grows with your child"
          subtitle="From foundational skills to specialised senior-school streams — explore the subjects and enrichment that shape every stage."
        />

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {curriculum.map((stream) => (
            <button
              key={stream.id}
              type="button"
              onClick={() => setActive(stream.id)}
              aria-pressed={active === stream.id}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
                active === stream.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-card text-foreground/70 hover:text-foreground hover:shadow-sm",
              )}
            >
              {stream.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStream.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-12 max-w-5xl"
          >
            <p className="mx-auto max-w-2xl text-center text-base text-muted-foreground">
              {activeStream.blurb}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeStream.subjects.map((subject) => (
                <div
                  key={subject.name}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg font-semibold leading-tight">
                      {subject.name}
                    </h3>
                    {subject.tag ? (
                      <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-accent-foreground">
                        {subject.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {subject.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">
            Curriculum is aligned to the CBSE framework and enriched with STEAM, sports and the arts.
          </p>
          <WhatsAppButton topic="prospectus" size="lg">
            Request the full curriculum &amp; prospectus
          </WhatsAppButton>
        </div>
      </Container>
    </Section>
  );
}
