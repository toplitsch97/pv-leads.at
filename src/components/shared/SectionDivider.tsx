import { cn } from "@/lib/utils"

interface SectionDividerProps {
  color?: string
  flip?: boolean
  className?: string
}

export function SectionDivider({
  color = "text-white",
  flip = false,
  className,
}: SectionDividerProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden leading-none",
        flip && "rotate-180",
        color,
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="block h-[30px] w-full md:h-[60px]"
      >
        <path d="M0,60 L720,0 L1440,60 Z" fill="currentColor" />
      </svg>
    </div>
  )
}
