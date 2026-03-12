"use client"

import { CheckCircle2 } from "lucide-react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { PartnerRegistrationForm } from "@/components/forms/PartnerRegistrationForm"
import { siteContent } from "@/data/content"

const trustPoints = [
  "Rückmeldung innerhalb von 48 Stunden",
  "100% kostenlos & unverbindlich",
  "DSGVO-konform",
  "Kein Vertrag, keine Bindung",
]

export function PartnerForm() {
  const { overline, headline, subheadline } = siteContent.partnerForm

  return (
    <SectionWrapper id="partner-form" className="bg-neutral-50">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Linke Seite: Info */}
        <div>
          <SectionHeader
            align="left"
            overline={overline}
            title={headline}
            description={subheadline}
          />

          <div className="mt-8 space-y-4">
            {trustPoints.map((point, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary-600 shrink-0" />
                <span className="text-secondary-700">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rechte Seite: Formular */}
        <div className="rounded-2xl bg-white p-6 md:p-8 shadow-lg border border-neutral-200">
          <PartnerRegistrationForm />
        </div>
      </div>
    </SectionWrapper>
  )
}
