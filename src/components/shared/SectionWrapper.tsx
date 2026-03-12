"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { cn } from "@/lib/utils"

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  dark?: boolean
  noPadding?: boolean
}

export function SectionWrapper({
  children,
  id,
  className,
  dark = false,
  noPadding = false,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        dark ? "bg-secondary-950 text-white" : "bg-bg-primary",
        !noPadding && "py-16 md:py-20 lg:py-24",
        className
      )}
    >
      <motion.div
        className={cn(!noPadding && "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8")}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" },
          },
        }}
      >
        {children}
      </motion.div>
    </section>
  )
}
