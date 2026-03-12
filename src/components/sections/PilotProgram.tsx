"use client"

import { useRef } from "react"
import { CheckCircle2 } from "lucide-react"
import { motion, useInView } from "motion/react"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { siteContent } from "@/data/content"
import { fadeUp, staggerContainer } from "@/lib/animations"

export function PilotProgram() {
  const { overline, headline, subheadline, benefits, cta, limitBadge } =
    siteContent.pilot
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      ref={ref}
      id="pilot"
      className="bg-gradient-to-br from-primary-50 to-primary-100/50 py-16 md:py-20 lg:py-24"
    >
      <motion.div
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeUp}
      >
        <SectionHeader
          overline={overline}
          title={headline}
          description={subheadline}
        />

        <motion.div
          className="mt-10 mx-auto max-w-xl text-left space-y-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, i) => (
            <motion.div key={i} className="flex gap-3" variants={fadeUp}>
              <CheckCircle2 className="h-6 w-6 text-primary-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-secondary-900">
                  {benefit.title}
                </h4>
                <p className="text-sm text-secondary-600">{benefit.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <a
          href="#partner-form"
          className="mt-10 inline-flex items-center justify-center rounded-xl bg-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5"
        >
          {cta}
        </a>

        <p className="mt-4 text-sm text-secondary-500">{limitBadge}</p>
      </motion.div>
    </section>
  )
}
