import type { Metadata } from "next"

import { FAQ_ITEMS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Valley View Medical Centre. Learn about walk-in clinic visits, OHIP coverage, virtual care, wait times, prescriptions, and more.",
}

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Find answers to common questions about our walk-in clinics, family practice, virtual care, and the services we offer across Durham Region."
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem key={index} value={`faq-${index}`}>
              <AccordionTrigger className="text-left text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}
