import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const DEFAULT_FAQS = [
  {
    q: "Is this therapy?",
    a: "No. This is education and practice. We work on self-understanding, coaching craft, and building. If you need clinical support, we’ll point you to resources.",
  },
  {
    q: "How is this different from a regular online course?",
    a: "You get a small cohort, real facilitators, and a community that holds you accountable. You’re not alone with a video player.",
  },
  {
    q: "Who are the coaches?",
    a: "Practitioners who also ship work of their own. Every coach trains in our method and must re-certify each year. We read every application ourselves.",
  },
  {
    q: "How much does it cost?",
    a: "Membership pricing lives on the Membership page. We keep it transparent, and we offer a few need-based seats each cohort.",
  },
  {
    q: "Is this in English only?",
    a: "The first cohort runs in English. We plan to add Vietnamese after cohort three.",
  },
  {
    q: "What if I don’t know what I need?",
    a: "Good. That’s a common place to begin. Join the waitlist and we’ll send you a short reflection to help you decide whether we’re a fit.",
  },
];

export default function FAQAccordion({ items = DEFAULT_FAQS, testId = "faq-accordion" }) {
  return (
    <Accordion type="single" collapsible className="w-full" data-testid={testId}>
      {items.map((item, i) => (
        <AccordionItem key={i} value={`faq-${i}`} className="border-b" style={{ borderColor: "var(--ic-border)" }}>
          <AccordionTrigger className="text-left text-[15.5px] font-medium py-5" data-testid={`faq-q-${i}`}>
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="text-[14.5px] pb-5" style={{ color: "var(--ic-muted)", lineHeight: 1.7 }}>
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
