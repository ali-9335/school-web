import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Programs } from "@/components/sections/programs";
import { Curriculum } from "@/components/sections/curriculum";
import { Facilities } from "@/components/sections/facilities";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Academics",
  description: `Explore academics at ${siteConfig.name} — a concept-first ${siteConfig.meta.board} curriculum from Nursery to Grade 12 with Science, Commerce and Humanities streams, plus STEAM, sports and the arts.`,
  alternates: { canonical: "/academics" },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        crumb="Academics"
        eyebrow="Teaching & Learning"
        title="Academics that inspire excellence"
        subtitle="A concept-first CBSE curriculum that balances rigour with creativity — preparing students for boards, competitive exams and life beyond school."
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=2000&q=70"
        align="left"
        stats={[
          { value: siteConfig.meta.board, label: "Affiliated board" },
          { value: siteConfig.meta.studentTeacherRatio, label: "Student-teacher ratio" },
          { value: "100%", label: "Board pass rate" },
        ]}
      />

      
      <Programs showCta={false} />

      <Curriculum />

      <Facilities />

      <CtaBand
        eyebrow="Plan your child's journey"
        title="Find the right program for your child"
        subtitle="Tell us your child's current grade on WhatsApp and we'll share the ideal pathway, curriculum and fee details."
        topic="admission"
        primaryLabel="Talk to our team"
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=2000&q=70"
      />
    </>
  );
}
