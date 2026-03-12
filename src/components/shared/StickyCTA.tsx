"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface StickyCTAProps {
  text?: string
  href?: string
}

export function StickyCTA({
  text = "Kostenlose Test-Leads sichern",
  href = "#partner-form",
}: StickyCTAProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      // Show after scrolling past the hero (roughly one viewport height)
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 p-4 backdrop-blur-md md:hidden",
        "transition-transform duration-300",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault()
          const target = document.querySelector(href)
          target?.scrollIntoView({ behavior: "smooth" })
        }}
        className="block w-full rounded-xl bg-primary-600 px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700"
      >
        {text}
      </a>
    </div>
  )
}
