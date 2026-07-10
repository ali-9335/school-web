import { Hero } from "@/components/sections/hero";
import { HomeWelcome } from "@/components/sections/home-welcome";
import { Programs } from "@/components/sections/programs";
import { WhyChoose } from "@/components/sections/why-choose";
import { StatsBand } from "@/components/sections/stats-band";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeWelcome />
      <Programs />
      <WhyChoose />
      <StatsBand />
      <Testimonials />
      <CtaBand
        title="Give your child the Nalanda advantage"
        subtitle="Admissions are open for the new session. Message us on WhatsApp and our team will guide you through every step — no forms, no waiting."
        topic="admission"
        primaryLabel="Enquire on WhatsApp"
      />
    </>
  );
}
