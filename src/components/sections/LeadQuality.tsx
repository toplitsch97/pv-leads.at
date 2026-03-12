"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Shield } from "lucide-react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { siteContent } from "@/data/content"
import { fadeUp, staggerContainer } from "@/lib/animations"

export function LeadQuality() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: true, margin: "-100px" })

  const { overline, headline, subheadline, dataPoints, hint } =
    siteContent.leadQuality

  return (
    <SectionWrapper id="lead-quality" className="bg-neutral-50">
      <SectionHeader
        overline={overline}
        title={headline}
        description={subheadline}
      />

      <motion.div
        ref={gridRef}
        className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {dataPoints.map((point, i) => (
          <motion.div
            key={i}
            className="rounded-2xl border border-neutral-100 bg-white p-6 transition-all hover:shadow-md hover:-translate-y-1"
            variants={{
              hidden: fadeUp.hidden,
              visible: {
                ...fadeUp.visible,
                transition: {
                  duration: 0.5,
                  ease: "easeOut" as const,
                  delay: i * 0.1,
                },
              },
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                <point.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary-900">
                  {point.label}
                </h3>
                <p className="mt-1 text-sm text-secondary-600">
                  {point.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* DSGVO Hint */}
      <motion.div
        className="mt-12 flex items-center justify-center gap-2 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <Shield className="h-5 w-5 shrink-0 text-primary-600" />
        <p className="text-sm text-secondary-500">{hint}</p>
      </motion.div>
    </SectionWrapper>
  )
}
