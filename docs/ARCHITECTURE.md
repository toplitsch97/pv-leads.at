# Technische Architektur – pv-leads.at

> Referenz für das Aufsetzen des Projekts, Ordnerstruktur und technische Entscheidungen.

## Projekttyp

- **Single-Page Landingpage** – keine Routes, kein Backend
- **Statisch exportierbar** – `output: 'export'` in `next.config.ts`
- **Kein CMS, kein Backend, keine Datenbank** (in Phase 1)
- Das Partnerformular sendet initial an einen externen Service (z.B. Formspree, oder eigene API in Phase 2)

## Setup-Befehle

### 1. Projekt initialisieren
```bash
npx create-next-app@latest pv-leads.at --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 2. shadcn/ui installieren
```bash
npx shadcn@latest init
```
- Style: `new-york`
- Base color: Custom (siehe DESIGN.md)
- CSS variables: Yes
- Nutzt unified `radix-ui` Package (nicht einzelne `@radix-ui/react-*`)

### 3. Weitere Dependencies
```bash
npm install motion lucide-react
```

### 4. Optionale Dependencies
```bash
npm install next-themes    # Falls Dark Mode gewünscht
npm install clsx tailwind-merge  # Falls nicht durch shadcn installiert
```

## Ordnerstruktur (Detail)

```
src/
├── app/
│   ├── layout.tsx              # Root Layout: Font, Metadata, ThemeProvider
│   ├── page.tsx                # Landingpage: importiert alle Sections
│   ├── globals.css             # Tailwind v4 @theme + Custom Styles
│   └── favicon.ico
│
├── components/
│   ├── ui/                     # shadcn/ui Komponenten (auto-generiert)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── card.tsx
│   │   ├── accordion.tsx       # Für FAQ
│   │   └── ...
│   │
│   ├── sections/               # Sektions-Komponenten (1 Datei pro Sektion)
│   │   ├── HeroSection.tsx
│   │   ├── TrustBar.tsx
│   │   ├── RegionalMap.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── LeadQuality.tsx
│   │   ├── PilotProgram.tsx
│   │   ├── FaqSection.tsx
│   │   ├── PartnerForm.tsx
│   │   └── Footer.tsx
│   │
│   ├── forms/
│   │   └── PartnerRegistrationForm.tsx  # Formular-Logik
│   │
│   ├── shared/                 # Wiederverwendbare Komponenten
│   │   ├── SectionWrapper.tsx  # Standard Section Container
│   │   ├── SectionHeader.tsx   # Overline + H2 + Subtext Pattern
│   │   ├── AnimatedCard.tsx    # Card mit Scroll-Animation
│   │   ├── StickyCTA.tsx       # Mobile Sticky Button
│   │   └── AustriaMap.tsx      # SVG Österreich-Karte
│   │
│   └── layout/
│       ├── Header.tsx          # Navigation (minimal, Sticky)
│       └── Footer.tsx          # Footer mit Links
│
├── lib/
│   ├── utils.ts                # cn() Helper, sonstige Utils
│   └── animations.ts           # Motion Variants (fadeUp, stagger, etc.)
│
├── data/
│   └── content.ts              # Alle statischen Texte, FAQ-Items, etc.
│
└── types/
    └── index.ts                # Shared TypeScript Interfaces
```

## Kern-Dateien

### `app/layout.tsx`
```tsx
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PV-Leads.at – Qualifizierte Photovoltaik-Leads für Installateure",
  description: "Erhalten Sie vorqualifizierte PV-Kundenanfragen aus Ihrer Region. Für Installateure, Solarfirmen und Elektrobetriebe in Österreich.",
  keywords: ["Photovoltaik Leads", "PV Leads Österreich", "Solar Kundenanfragen", "Installateure"],
  openGraph: {
    title: "PV-Leads.at – Qualifizierte PV-Leads für Installateure",
    description: "Vorqualifizierte Kundenanfragen für Photovoltaik-Installateure in Österreich.",
    url: "https://pv-leads.at",
    siteName: "PV-Leads.at",
    locale: "de_AT",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

### `app/page.tsx`
```tsx
import { HeroSection } from "@/components/sections/HeroSection"
import { TrustBar } from "@/components/sections/TrustBar"
import { RegionalMap } from "@/components/sections/RegionalMap"
import { ProblemSection } from "@/components/sections/ProblemSection"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { LeadQuality } from "@/components/sections/LeadQuality"
import { PilotProgram } from "@/components/sections/PilotProgram"
import { FaqSection } from "@/components/sections/FaqSection"
import { PartnerForm } from "@/components/sections/PartnerForm"
import { Footer } from "@/components/sections/Footer"
import { StickyCTA } from "@/components/shared/StickyCTA"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <RegionalMap />
      <ProblemSection />
      <HowItWorks />
      <LeadQuality />
      <PilotProgram />
      <FaqSection />
      <PartnerForm />
      <Footer />
      <StickyCTA />
    </main>
  )
}
```

### `app/globals.css` (Tailwind v4)
```css
@import "tailwindcss";

@theme {
  /* Alle Farben aus DESIGN.md hier einfügen */
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
}

/* Smooth Scroll für Anchor Links */
html {
  scroll-behavior: smooth;
}

/* Custom Scrollbar (optional) */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-neutral-100);
}

::-webkit-scrollbar-thumb {
  background: var(--color-neutral-300);
  border-radius: 4px;
}
```

### `next.config.ts`
```ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "export",          // Statischer Export
  images: {
    unoptimized: true,       // Nötig für statischen Export
  },
}

export default nextConfig
```

## Shared Components – Specs

### `SectionWrapper`
Standard-Container für jede Sektion:
```tsx
interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  dark?: boolean           // Dunkler Hintergrund
}
```
- Wendet Standard-Padding und max-width an
- Wechselt BG-Farbe basierend auf `dark` prop
- Scroll-Animation mit Motion

### `SectionHeader`
Wiederverwendbarer Section-Header:
```tsx
interface SectionHeaderProps {
  overline?: string
  title: string
  description?: string
  light?: boolean          // Helle Textfarbe (für dunkle BGs)
}
```

### `AnimatedCard`
Card mit Scroll-Reveal:
```tsx
interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number           // Stagger delay
}
```

## Formular-Handling

### Phase 1 (MVP)
- Client-side Formular mit React State
- Validierung mit HTML5 `required` + einfache Pattern-Checks
- Submit an Formspree oder ähnlichen Service
- Success/Error States im UI

### Phase 2 (später)
- Eigene API Route
- Datenbank-Anbindung
- E-Mail Benachrichtigungen
- CRM Integration

## SEO & Meta

- Structured Data (JSON-LD) für LocalBusiness
- Open Graph Tags für Social Sharing
- Canonical URL: `https://pv-leads.at`
- Robots: `index, follow`
- Sitemap.xml (bei statischem Export generieren)
- `lang="de"` auf `<html>`

## Performance-Ziele

| Metrik | Ziel |
|---|---|
| Lighthouse Performance | > 95 |
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| Bundle Size | < 200KB (gzipped) |
| First Load JS | < 100KB |

## Deployment

- **Hosting:** Vercel (empfohlen) oder Netlify
- **Domain:** pv-leads.at
- **SSL:** Automatisch via Hosting
- **CDN:** Automatisch via Hosting
