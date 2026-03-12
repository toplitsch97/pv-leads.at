"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { cn } from "@/lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  variant?: "default" | "feature" | "demand"
}

const variantStyles: Record<NonNullable<AnimatedCardProps["variant"]>, string> = {
  default:
    "rounded-2xl border border-neutral-200 bg-white p-6 md:p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1",
  feature:
    "rounded-2xl border border-neutral-100 bg-neutral-50 p-6 md:p-8 transition-all hover:shadow-md hover:-translate-y-1",
  demand:
    "rounded-xl border border-primary-200/50 bg-white p-4 shadow-md transition-all hover:shadow-lg hover:-translate-y-1",
}

export function AnimatedCard({
  children,
  className,
  delay = 0,
  variant = "default",
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      className={cn(variantStyles[variant], className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" as const, delay },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
