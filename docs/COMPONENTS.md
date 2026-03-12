# Komponentenstruktur – pv-leads.at

> Detaillierter Komponentenbaum mit Props, Verantwortlichkeiten und Abhängigkeiten.
> Referenz für Agenten, die Komponenten implementieren.

## Komponentenbaum

```
page.tsx
├── HeroSection
│   ├── Badge (overline)
│   ├── Button (primary CTA)
│   ├── Button (secondary CTA)
│   └── TrustHints (3 inline items)
│
├── TrustBar
│   └── TrustItem × 4
│       ├── Icon (Lucide)
│       ├── Title
│       └── Description
│
├── RegionalMap
│   ├── AustriaMap (SVG)
│   │   └── MapPin × 6 (mit Pulse-Animation)
│   └── DemandCard × 5
│       ├── RegionBadge
│       └── PropertyDetails
│
├── ProblemSection
│   ├── SectionHeader
│   └── ProblemCard × 4
│       ├── Icon (Lucide)
│       ├── Title
│       └── Description
│
├── HowItWorks
│   ├── SectionHeader
│   └── StepCard × 3
│       ├── StepNumber
│       ├── Icon (Lucide)
│       ├── Title
│       └── Description
│
├── LeadQuality
│   ├── SectionHeader
│   └── QualityGrid
│       └── QualityItem × 9
│           ├── Icon (Lucide)
│           ├── Label
│           └── Description
│
├── PilotProgram
│   ├── SectionHeader
│   ├── BenefitItem × 4
│   │   ├── CheckIcon
│   │   ├── Title
│   │   └── Description
│   ├── Button (CTA)
│   └── LimitBadge
│
├── FaqSection
│   ├── SectionHeader
│   └── Accordion (shadcn)
│       └── AccordionItem × 7
│           ├── AccordionTrigger (Frage)
│           └── AccordionContent (Antwort)
│
├── PartnerForm
│   ├── SectionHeader
│   └── PartnerRegistrationForm
│       ├── Input × 6 (shadcn)
│       ├── Button (submit)
│       └── PrivacyNotice
│
├── Footer
│   ├── Logo
│   ├── FooterColumn × 3
│   └── Copyright
│
└── StickyCTA (fixed, mobile only)
    └── Button (primary)
```

## Shared Components – Detailspezifikation

### `SectionWrapper`
**Datei:** `components/shared/SectionWrapper.tsx`

```tsx
interface SectionWrapperProps {
  children: React.ReactNode
  id?: string                    // Anchor-Link ID
  className?: string             // Zusätzliche Klassen
  dark?: boolean                 // Dunkler Hintergrund (secondary-950)
  noPadding?: boolean            // Padding deaktivieren
}
```

**Verantwortung:**
- Standard Section Padding (`py-16 md:py-20 lg:py-24`)
- Max-Width Container (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`)
- Scroll-reveal Animation (Motion `useInView`)
- Hintergrundfarbe wechseln (weiß/hellgrau/dunkel)

**Verwendung:**
```tsx
<SectionWrapper id="how-it-works" dark>
  <SectionHeader title="..." />
  {/* Content */}
</SectionWrapper>
```

---

### `SectionHeader`
**Datei:** `components/shared/SectionHeader.tsx`

```tsx
interface SectionHeaderProps {
  overline?: string              // Kleiner Text über der Headline
  title: string                  // H2 Headline
  description?: string           // Subtext unter der Headline
  light?: boolean                // Helle Farben (für dunkle BGs)
  align?: "center" | "left"     // Ausrichtung (default: center)
}
```

**Verantwortung:**
- Konsistentes Header-Pattern für alle Sektionen
- Responsive Typografie-Skalierung
- Overline als uppercase Label
- Max-width `max-w-3xl` für zentrierten Text

---

### `AnimatedCard`
**Datei:** `components/shared/AnimatedCard.tsx`

```tsx
interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number                 // Stagger delay (0, 0.1, 0.2, etc.)
  variant?: "default" | "feature" | "demand"  // Visueller Stil
}
```

**Verantwortung:**
- Scroll-triggered fadeUp Animation
- Card-Styling basierend auf Variant
- Hover-Effekte (shadow, translate)

---

### `StickyCTA`
**Datei:** `components/shared/StickyCTA.tsx`

```tsx
interface StickyCTAProps {
  text?: string                  // Button Text (default: "Kostenlose Test-Leads sichern")
  href?: string                  // Scroll target (default: "#partner-form")
}
```

**Verantwortung:**
- Fixed am unteren Bildschirmrand
- Nur auf Mobile sichtbar (`md:hidden`)
- Erscheint erst nach Scrollen über Hero hinaus
- Backdrop blur + semi-transparent BG
- Smooth scroll zum Formular

---

### `AustriaMap`
**Datei:** `components/shared/AustriaMap.tsx`

```tsx
interface AustriaMapProps {
  hotspots: Hotspot[]            // Array von Pin-Positionen
  activeHotspot?: string         // Aktiver Hotspot (highlight)
  onHotspotClick?: (id: string) => void
}

interface Hotspot {
  id: string
  name: string                   // z.B. "Dornbirn"
  x: number                     // SVG X-Position (%)
  y: number                     // SVG Y-Position (%)
}
```

**Verantwortung:**
- SVG-Rendering der Österreich-Karte
- Hotspot-Pins mit Pulse-Animation
- Optional: Click-Handler für interaktive Auswahl
- Responsive Skalierung

---

## Sections Components – Detailspezifikation

### `HeroSection`
**Datei:** `components/sections/HeroSection.tsx`

**Keine Props** (statischer Content)

**Struktur:**
- Volle Viewport-Höhe (`min-h-screen` oder `min-h-[90vh]`)
- Dunkler Gradient-Hintergrund
- Zentrierter Content
- Zwei CTA-Buttons nebeneinander (mobile: stacked)
- Trust-Hints als horizontale Liste unten

**Besonderheiten:**
- Keine Scroll-Animation (sofort sichtbar)
- Sekundär-CTA scrollt zu `#how-it-works`
- Primär-CTA scrollt zu `#partner-form`

---

### `TrustBar`
**Datei:** `components/sections/TrustBar.tsx`

**Keine Props**

**Struktur:**
- Heller Hintergrund oder weiß
- 4 Items in einer Reihe (mobile: 2×2 Grid)
- Jedes Item: Icon + Titel + kurzer Text
- Leicht vom Hero abgesetzt (z.B. mit Border oder Shadow)

---

### `RegionalMap`
**Datei:** `components/sections/RegionalMap.tsx`

**Keine Props**

**Layout:**
- Dunkler Hintergrund (`secondary-950`)
- Desktop: Map links (60%), Cards rechts (40%)
- Mobile: Map oben, Cards darunter (horizontal scroll)
- 5 Demand Cards mit Beispieldaten
- Optional: Aktive Card highlighted entsprechenden Pin

**Subkomponenten:**
- `AustriaMap` (shared)
- `DemandCard` (lokal definiert)

---

### `ProblemSection`
**Datei:** `components/sections/ProblemSection.tsx`

**Layout:**
- Heller Hintergrund
- 2×2 Grid (mobile: 1 Spalte)
- 4 Pain-Point Cards mit Icons
- Stagger-Animation

---

### `HowItWorks`
**Datei:** `components/sections/HowItWorks.tsx`

**Layout:**
- Heller/weißer Hintergrund
- 3 Schritte horizontal (mobile: vertikal)
- Verbindungslinie zwischen Steps (optional)
- Große Nummern (01, 02, 03) als visuelles Element
- Icons pro Step

---

### `LeadQuality`
**Datei:** `components/sections/LeadQuality.tsx`

**Layout:**
- Heller Hintergrund
- 3×3 Grid (mobile: 1 Spalte, tablet: 2 Spalten)
- Jedes Item: Icon + Label + kurze Beschreibung
- Oder als große Card mit Checkliste

---

### `PilotProgram`
**Datei:** `components/sections/PilotProgram.tsx`

**Layout:**
- Akzent-Hintergrund (leichter Primary-Tint oder Gradient)
- Zentrierter Content
- 4 Benefit-Punkte als Liste
- Großer CTA-Button
- "Limitiert auf 20 Partner" Badge

---

### `FaqSection`
**Datei:** `components/sections/FaqSection.tsx`

**Layout:**
- Heller Hintergrund
- shadcn/ui Accordion Komponente
- Max-width `max-w-3xl` zentriert
- 7 FAQ Items

**Abhängigkeiten:**
- `@/components/ui/accordion` (shadcn)

---

### `PartnerForm`
**Datei:** `components/sections/PartnerForm.tsx`

**Layout:**
- Heller Hintergrund oder leichter Tint
- 2-Spalten Layout (mobile: 1 Spalte)
  - Links: Text + Trust-Elemente
  - Rechts: Formular
- Formular in eigener Komponente

**Abhängigkeiten:**
- `PartnerRegistrationForm` (forms/)
- `@/components/ui/input` (shadcn)
- `@/components/ui/button` (shadcn)

---

### `PartnerRegistrationForm`
**Datei:** `components/forms/PartnerRegistrationForm.tsx`

```tsx
interface FormData {
  company: string
  contact: string
  email: string
  phone: string
  region: string
  website: string
}
```

**Verantwortung:**
- React State für Formulardaten
- Client-side Validierung
- Submit-Handler (Phase 1: Formspree / API)
- Loading, Success, Error States
- DSGVO-Checkbox

**States:**
- `idle` → Formular sichtbar
- `submitting` → Button disabled, Spinner
- `success` → Danke-Nachricht
- `error` → Fehlermeldung mit Retry

---

## shadcn/ui Komponenten (zu installieren)

```bash
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add badge
npx shadcn@latest add card
npx shadcn@latest add accordion
npx shadcn@latest add label
npx shadcn@latest add checkbox        # Für DSGVO-Checkbox
```

## Lucide Icons (zu verwenden)

| Kontext | Icon Name |
|---|---|
| Eigentümer | `Home`, `Shield` |
| Regional | `MapPin`, `Map` |
| Max 3 | `Users`, `UserCheck` |
| Pilot | `Rocket`, `Sparkles` |
| Teure Werbung | `CircleDollarSign`, `TrendingDown` |
| Unqualifiziert | `UserX`, `XCircle` |
| Keine Planung | `CalendarX2`, `BarChart3` |
| Zeitverlust | `Clock`, `Timer` |
| Step 1 | `ClipboardCheck` |
| Step 2 | `ShieldCheck` |
| Step 3 | `Send`, `Handshake` |
| Leadqualität | `CheckCircle2`, `FileCheck` |
| Checkmark | `Check`, `CircleCheck` |
| Pfeil | `ArrowRight`, `ChevronRight` |
| Telefon | `Phone` |
| E-Mail | `Mail` |
| Website | `Globe` |

## Data Layer

### `data/content.ts`

Alle statischen Inhalte in einem zentralen Objekt:

```tsx
export const siteContent = {
  hero: { headline, subheadline, primaryCta, secondaryCta, trustHints },
  trustBar: { items: TrustItem[] },
  map: { headline, subheadline, demandCards: DemandCard[] },
  problem: { headline, subheadline, painPoints: PainPoint[] },
  howItWorks: { headline, subheadline, steps: Step[] },
  leadQuality: { headline, subheadline, dataPoints: DataPoint[] },
  pilot: { headline, subheadline, benefits: Benefit[], cta },
  faq: { headline, items: FaqItem[] },
  partnerForm: { headline, subheadline, fields: FormField[] },
  footer: { columns: FooterColumn[] },
}
```

Dies hält Content getrennt von Komponenten → einfach zu ändern, zu lokalisieren.
