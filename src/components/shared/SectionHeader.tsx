import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  overline?: string
  title: string
  description?: string
  light?: boolean
  align?: "center" | "left"
}

export function SectionHeader({
  overline,
  title,
  description,
  light = false,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      {overline && (
        <span
          className={cn(
            "text-xs md:text-sm font-semibold uppercase tracking-wider",
            light ? "text-primary-400" : "text-primary-600"
          )}
        >
          {overline}
        </span>
      )}
      <h2
        className={cn(
          "mt-3 text-3xl md:text-4xl font-bold",
          light ? "text-white" : "text-secondary-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg",
            light ? "text-secondary-300" : "text-secondary-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
