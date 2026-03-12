"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { siteContent } from "@/data/content"
import { fadeUp, staggerContainer } from "@/lib/animations"

export function HowItWorks() {
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: true, margin: "-100px" })

  const { overline, headline, subheadline, steps } = siteContent.howItWorks

  return (
    <SectionWrapper id="how-it-works" className="bg-white">
      <SectionHeader
        overline={overline}
        title={headline}
        description={subheadline}
      />

      <motion.div
        ref={gridRef}
        className="relative mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {/* Dashed connection line between steps on desktop */}
        <div className="absolute top-[140px] left-[20%] right-[20%] hidden md:block">
          <div className="h-px w-full border-t-2 border-dashed border-primary-200" />
        </div>

        {steps.map((step, i) => (
          <motion.div
            key={i}
            className="relative text-center"
            variants={{
              hidden: fadeUp.hidden,
              visible: {
                ...fadeUp.visible,
                transition: {
                  duration: 0.5,
                  ease: "easeOut" as const,
                  delay: i * 0.15,
                },
              },
            }}
          >
            {/* Large number */}
            <span className="text-5xl font-extrabold text-primary-200">
              {step.number}
            </span>

            {/* Icon container */}
            <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-primary-600">
              <step.icon className="h-8 w-8" />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-secondary-900">
              {step.title}
            </h3>
            <p className="mt-3 text-secondary-600 leading-relaxed">
              {step.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
