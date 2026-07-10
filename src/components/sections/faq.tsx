import { MessageCircleQuestion } from "lucide-react";

import { faqs } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow="Good to Know"
              title="Frequently asked questions"
              subtitle="Everything parents ask before joining the Nalanda family. Can't find your answer? We're just a message away."
            />
            <Reveal className="mt-8">
              <Button asChild variant="outline">
                <a href={getWhatsAppLink("enquiry")} target="_blank" rel="noopener noreferrer">
                  <MessageCircleQuestion className="size-4" />
                  Ask us on WhatsApp
                </a>
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`item-${i}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>
                      <p className="leading-relaxed">{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
