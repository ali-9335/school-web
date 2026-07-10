import type { Metadata } from "next";
import { CalendarDays, FileText, PhoneCall, ScrollText } from "lucide-react";

import { siteConfig } from "@/config/site";
import { admissionDates } from "@/config/content";
import { PageHero } from "@/components/layout/page-hero";
import { AdmissionProcess } from "@/components/sections/admission-process";
import { Faq } from "@/components/sections/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Admissions to ${siteConfig.name} are open for Nursery to Grade 12. Discover the simple WhatsApp-first process, important dates, and request the prospectus & fee structure.`,
  alternates: { canonical: "/admissions" },
};

const quickActions = [
  {
    icon: <ScrollText className="size-5" />,
    title: "Request the prospectus",
    description: "Get our detailed prospectus delivered to you instantly.",
    topic: "prospectus" as const,
    label: "Get prospectus",
  },
  {
    icon: <FileText className="size-5" />,
    title: "Ask for the fee structure",
    description: "Grade-wise fees with no hidden charges, shared transparently.",
    topic: "prospectus" as const,
    label: "Get fee details",
  },
  {
    icon: <PhoneCall className="size-5" />,
    title: "Request a callback",
    description: "Prefer to talk? Our admissions team will call you back.",
    topic: "callback" as const,
    label: "Request callback",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        crumb="Admissions"
        eyebrow="Join the Nalanda Family"
        title="Admissions open for the new session"
        subtitle="From Nursery to Grade 12, we welcome curious minds and supportive families. Starting is as simple as sending us a WhatsApp message."
        image="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=2000&q=70"
        stats={[
          { value: siteConfig.meta.grades, label: "Grades offered" },
          { value: siteConfig.meta.board, label: "Affiliated board" },
          { value: siteConfig.meta.studentTeacherRatio, label: "Student-teacher ratio" },
        ]}
      />

      <AdmissionProcess />

      {/* Important dates + quick actions */}
      <Section className="bg-secondary/40">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Important dates */}
            <Reveal direction="right" className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-primary to-[#13234a] p-8 text-primary-foreground shadow-card sm:p-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                  <CalendarDays className="size-6" />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-bold">Key admission dates</h2>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  Mark your calendar — and reach out any time for the latest schedule.
                </p>
                <ul className="mt-6 divide-y divide-white/15">
                  {admissionDates.map((d) => (
                    <li key={d.label} className="flex items-center justify-between gap-4 py-3.5">
                      <span className="text-sm text-primary-foreground/80">{d.label}</span>
                      <span className="text-right text-sm font-semibold">{d.value}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <WhatsAppButton topic="visit">Book a campus visit</WhatsAppButton>
                </div>
              </div>
            </Reveal>

            {/* Quick actions */}
            <div className="lg:col-span-7">
              <SectionHeader
                align="left"
                eyebrow="Everything in one message"
                title="Get what you need, instantly"
                subtitle="No forms to fill. Pick what you need and we'll send it right over on WhatsApp."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-1">
                {quickActions.map((a) => (
                  <Reveal
                    key={a.title}
                    className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-card sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        {a.icon}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-semibold">{a.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                      </div>
                    </div>
                    <WhatsAppButton
                      topic={a.topic}
                      variant="outline"
                      showIcon={false}
                      className="shrink-0"
                    >
                      <WhatsAppIcon className="size-4 text-[#25D366]" />
                      {a.label}
                    </WhatsAppButton>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Faq />
      <FaqJsonLd />

      <CtaBand
        eyebrow="Seats are limited"
        title="Secure your child's seat today"
        subtitle="Our admissions team is ready to help. Start the conversation on WhatsApp and we'll take it from there."
        topic="admission"
        primaryLabel="Start your application"
        image="https://images.unsplash.com/photo-1597392582469-a697322d5c16?auto=format&fit=crop&w=2000&q=70"
      />
    </>
  );
}
