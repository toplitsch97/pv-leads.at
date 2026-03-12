"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { siteContent } from "@/data/content"
import { fadeUp, staggerContainer } from "@/lib/animations"

export function ProblemSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: true, margin: "-100px" })

  const { overline, headline, subheadline, painPoints } = siteContent.problem

  return (
    <SectionWrapper id="problem" className="bg-neutral-50">
      <SectionHeader
        overline={overline}
        title={headline}
        description={subheadline}
      />

      <motion.div
        ref={gridRef}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {painPoints.map((point, i) => (
          <motion.div
            key={i}
            className="rounded-2xl border border-neutral-100 bg-white p-6 md:p-8 transition-all hover:shadow-md hover:-translate-y-1"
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
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <point.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-secondary-900">
              {point.title}
            </h3>
            <p className="mt-2 text-secondary-600 leading-relaxed">
              {point.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
