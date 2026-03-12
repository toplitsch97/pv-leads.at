"use client"

import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeader } from "@/components/shared/SectionHeader"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { siteContent } from "@/data/content"

export function FaqSection() {
  const { overline, headline, items } = siteContent.faq

  return (
    <SectionWrapper id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl">
        <SectionHeader overline={overline} title={headline} />

        <Accordion className="mt-12">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium text-secondary-900">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-secondary-600 leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </SectionWrapper>
  )
}
