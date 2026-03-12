"use client"

import { MapPin, Home, Ruler, CheckCircle2 } from "lucide-react"
import { SectionHeader } from "@/components/shared/SectionHeader"
import { AustriaMap } from "@/components/shared/AustriaMap"
import { siteContent } from "@/data/content"
import type { DemandCard as DemandCardType } from "@/types"

const mapContent = siteContent.map

function DemandCard({ card }: { card: DemandCardType }) {
  return (
    <div className="min-w-[260px] lg:min-w-0 rounded-xl border border-primary-500/20 bg-white p-4 shadow-md">
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-primary-500" />
        <span className="text-sm font-semibold text-secondary-900">
          {card.region}, {card.bundesland}
        </span>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-secondary-600">
          <Home className="h-3.5 w-3.5 shrink-0" />
          {card.buildingType}
        </div>
        <div className="flex items-center gap-2 text-xs text-secondary-600">
          <Ruler className="h-3.5 w-3.5 shrink-0" />
          {card.detail}
        </div>
        {card.isOwner && (
          <div className="flex items-center gap-2 text-xs font-medium text-primary-600">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Eigentümer
          </div>
        )}
      </div>
    </div>
  )
}

export function RegionalMap() {
  return (
    <section id="regionale-nachfrage" className="bg-secondary-950 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          light
          overline={mapContent.overline}
          title={mapContent.headline}
          description={mapContent.subheadline}
        />

        <div className="mt-12 grid lg:grid-cols-5 gap-8">
          {/* Map - 3/5 columns */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-secondary-900/50 border border-secondary-700/30 p-6 md:p-8">
              <AustriaMap hotspots={mapContent.hotspots} />
            </div>
          </div>

          {/* Demand Cards - 2/5 columns */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {mapContent.demandCards.map((card) => (
              <DemandCard key={card.id} card={card} />
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-secondary-500 italic">
          {mapContent.disclaimer}
        </p>
      </div>
    </section>
  )
}
