import { type LucideIcon } from "lucide-react"

export interface TrustItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface DemandCard {
  id: string
  region: string
  bundesland: string
  buildingType: string
  detail: string
  isOwner: boolean
}

export interface Hotspot {
  id: string
  name: string
  x: number
  y: number
}

export interface PainPoint {
  icon: LucideIcon
  title: string
  text: string
}

export interface Step {
  number: string
  icon: LucideIcon
  title: string
  text: string
}

export interface DataPoint {
  icon: LucideIcon
  label: string
  description: string
}

export interface Benefit {
  title: string
  text: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FormField {
  name: string
  label: string
  placeholder: string
  required: boolean
  type?: string
}

export interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}
