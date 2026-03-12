"use client"

import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import type { Hotspot } from "@/types"

interface AustriaMapProps {
  hotspots: Hotspot[]
  activeHotspot?: string
  onHotspotClick?: (id: string) => void
  className?: string
}

/**
 * Stilisierte SVG-Karte von Österreich mit allen 9 Bundesländern.
 * Vereinfachte, aber erkennbare Umrisse in ost-west gestreckter Form.
 */
export function AustriaMap({
  hotspots,
  activeHotspot,
  onHotspotClick,
  className,
}: AustriaMapProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 1000 500"
        className="h-auto w-full"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Karte von Österreich mit Nachfrage-Hotspots"
      >
        {/* --- Bundesländer-Pfade --- */}
        {/* Vorarlberg – klein, ganz links */}
        <path
          d="M45,220 L65,195 L80,200 L90,225 L95,260 L85,290 L65,295 L45,275 L40,250 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Tirol – breit, links-mitte, typische Schmetterlingsform */}
        <path
          d="M95,260 L90,225 L80,200 L100,180 L130,170 L160,165 L190,175 L220,170 L250,178 L280,185 L310,200 L320,225 L305,240 L280,250 L260,265 L240,280 L225,300 L200,310 L175,300 L155,290 L140,295 L120,290 L100,280 L95,260 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Salzburg – mitte */}
        <path
          d="M310,200 L320,225 L340,195 L365,175 L395,170 L420,180 L430,205 L425,235 L410,260 L390,275 L365,280 L340,270 L320,280 L305,290 L280,295 L260,265 L280,250 L305,240 L310,200 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Kärnten – unten mitte */}
        <path
          d="M225,300 L240,280 L260,265 L280,295 L305,290 L320,280 L340,270 L365,280 L390,275 L410,300 L430,320 L450,340 L460,365 L440,380 L410,385 L380,378 L350,370 L320,365 L290,358 L265,350 L240,340 L225,325 L225,300 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Steiermark – rechts mitte, groß */}
        <path
          d="M410,260 L425,235 L430,205 L450,190 L480,180 L510,175 L540,185 L565,200 L580,225 L590,255 L585,280 L575,310 L560,335 L540,355 L515,370 L490,375 L460,365 L450,340 L430,320 L410,300 L390,275 L410,260 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Oberösterreich – oben mitte */}
        <path
          d="M365,175 L395,170 L420,180 L430,205 L450,190 L480,180 L510,175 L540,160 L570,145 L595,135 L620,130 L640,140 L650,165 L640,190 L620,200 L595,195 L570,200 L545,195 L540,185 L510,175 L480,180 L450,190 L430,205 L425,190 L395,170 L365,175 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* Niederösterreich – rechts oben, groß, umschließt Wien */}
        <path
          d="M620,130 L650,115 L685,100 L720,90 L755,85 L790,90 L825,100 L855,115 L875,135 L885,165 L880,195 L870,220 L855,240 L835,255 L810,265 L785,270 L760,260 L740,245 L730,225 L740,205 L755,195 L745,180 L730,170 L710,175 L690,185 L670,195 L650,200
          L640,190 L650,165 L640,140 L620,130 Z
          M755,165 L770,155 L790,160 L800,175 L795,195 L780,200 L765,195 L755,180 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
          fillRule="evenodd"
        />

        {/* Wien – kleiner Fleck innerhalb von NÖ */}
        <path
          d="M755,165 L770,155 L790,160 L800,175 L795,195 L780,200 L765,195 L755,180 Z"
          className="fill-secondary-700/60 stroke-secondary-500"
          strokeWidth="1.5"
        />

        {/* Burgenland – ganz rechts, schmal */}
        <path
          d="M810,265 L835,255 L855,240 L870,220 L880,195 L885,225 L890,260 L888,295 L882,330 L870,360 L855,380 L835,390 L815,385 L800,370 L790,345 L785,320 L790,295 L795,275 L810,265 Z"
          className="fill-secondary-800/50 stroke-secondary-600"
          strokeWidth="1.5"
        />

        {/* --- Hotspot-Pins --- */}
        {hotspots.map((hotspot) => {
          const cx = (hotspot.x / 100) * 1000
          const cy = (hotspot.y / 100) * 500
          const isActive = activeHotspot === hotspot.id

          return (
            <g
              key={hotspot.id}
              className={cn(
                "cursor-pointer",
                onHotspotClick && "pointer-events-auto"
              )}
              onClick={() => onHotspotClick?.(hotspot.id)}
            >
              {/* Outer pulse ring */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={isActive ? 16 : 12}
                className="fill-primary-500/20"
                animate={{
                  scale: [1, 1.6, 1],
                  opacity: [0.4, 0, 0.4],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Inner pulse ring */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={isActive ? 12 : 8}
                className="fill-primary-500/30"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 0.2, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              />

              {/* Core pin dot */}
              <motion.circle
                cx={cx}
                cy={cy}
                r={isActive ? 7 : 5}
                className={cn(
                  "stroke-primary-300",
                  isActive ? "fill-primary-400" : "fill-primary-500"
                )}
                strokeWidth="1.5"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* City label */}
              <text
                x={cx + (isActive ? 14 : 10)}
                y={cy + 4}
                className="fill-white text-[11px] font-medium"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
              >
                {hotspot.name}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
