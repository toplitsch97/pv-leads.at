# PV-Leads.at – Projekt-Gehirn

> Zentrale Wissensbasis für alle Agenten. Lies dieses Dokument IMMER zuerst.

## Projekt-Überblick

**Domain:** pv-leads.at
**Typ:** B2B Landingpage (Single Page)
**Zielgruppe:** Photovoltaik-Installateure, Solarfirmen, Elektrobetriebe in Österreich
**Ziel:** Installateure als Partner gewinnen, die qualifizierte PV-Leads aus ihrer Region erhalten möchten
**Land/Sprache:** Österreich / Deutsch

> ⚠️ NICHT für Endkunden! Kein Solarrechner, kein Vergleichsportal.

## Kernbotschaft

„Qualifizierte PV-Leads aus Ihrer Region – statt teurer Streuverluste in Werbung."

## Tech Stack (Stand März 2026)

| Technologie | Version | Zweck |
|---|---|---|
| **Next.js** | 16.1.x | Framework (App Router) |
| **React** | 19.2.x | UI Library |
| **TypeScript** | 5.x | Type Safety |
| **Tailwind CSS** | 4.2.x | Styling (CSS-first config via `@theme`) |
| **shadcn/ui** | CLI v4 | UI Components (unified `radix-ui` package) |
| **Motion** | 12.x | Animationen (`motion` package, nicht `framer-motion`) |
| **Lucide React** | latest | Icons |
| **next-themes** | latest | Dark/Light Mode (optional) |

### Wichtige Tech-Änderungen vs. ältere Versionen

- **Tailwind v4**: Kein `tailwind.config.js` mehr → CSS-first config mit `@theme` Direktive in CSS
- **shadcn/ui**: Nutzt jetzt einheitliches `radix-ui` Package statt einzelner `@radix-ui/react-*` Packages
- **Motion**: Import von `motion` statt `framer-motion` (Paketname geändert)
- **Next.js 16**: Turbopack ist Standard für `next dev` und `next build`
- **React 19.2**: Server Components, Server Functions, Activity API sind stable

## Projekt-Struktur

```
pv-leads.at/
├── CLAUDE.md                    # ← Dieses Dokument (Haupt-Brain)
├── docs/
│   ├── DESIGN.md                # Design System, Farben, Typography
│   ├── ARCHITECTURE.md          # Technische Architektur, Ordnerstruktur
│   ├── COPY.md                  # Alle Texte/Copy für jede Sektion
│   ├── COMPONENTS.md            # Komponentenbaum & Specs
│   └── SECTIONS.md              # Sektion-für-Sektion Bauplan
├── .claude/                     # Claude Skills & Konfiguration
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root Layout
│   │   ├── page.tsx             # Hauptseite (Landingpage)
│   │   └── globals.css          # Tailwind v4 @theme + globale Styles
│   ├── components/
│   │   ├── ui/                  # shadcn/ui Base-Komponenten
│   │   ├── sections/            # Sektions-Komponenten (Hero, FAQ, etc.)
│   │   ├── forms/               # Formular-Komponenten
│   │   └── shared/              # Wiederverwendbare Komponenten
│   ├── lib/
│   │   └── utils.ts             # Utility-Funktionen (cn, etc.)
│   ├── data/
│   │   └── content.ts           # Statischer Content (Copy, FAQ, etc.)
│   └── types/
│       └── index.ts             # TypeScript Typen
├── public/
│   └── images/                  # Statische Bilder, SVGs
├── package.json
├── tsconfig.json
└── next.config.ts               # Next.js Konfiguration
```

## Sektionen (Reihenfolge)

1. **Hero** – Headline, Subheadline, 2x CTA, Trust-Hinweis
2. **Trust Bar** – 4 Vertrauenselemente als Icons
3. **Regionale Nachfrage-Map** – Stilisierte Österreich-Karte + Demand Cards
4. **Problem** – Pain Points der Installateure
5. **How it Works** – 3 Schritte
6. **Lead Quality** – Welche Daten pro Lead erfasst werden
7. **Pilot Program** – Risk Reversal, kostenlose Test-Leads
8. **FAQ** – Einwände beantworten
9. **Partner Form** – Registrierungsformular
10. **Footer** – Impressum, Datenschutz, Kontakt

## Konventionen

### Code-Style
- TypeScript strict mode
- Functional Components mit Arrow Functions
- Props als `interface` definieren, nicht `type`
- Deutsche Kommentare nur wo nötig, Code auf Englisch
- Tailwind-Klassen direkt im JSX, keine separaten CSS-Dateien
- `cn()` Helper für bedingte Klassen (aus `lib/utils.ts`)

### Namensgebung
- Komponenten: PascalCase (`HeroSection.tsx`)
- Dateien: PascalCase für Komponenten, camelCase für Utils
- CSS-Variablen: kebab-case (`--color-primary`)
- Sektions-IDs: kebab-case (`#how-it-works`)

### Responsive Breakpoints (Tailwind v4)
- Mobile first: Default styles = Mobile
- `sm:` → 640px
- `md:` → 768px
- `lg:` → 1024px
- `xl:` → 1280px

### Animationen
- Scroll-triggered Animationen mit Motion `useInView`
- Subtil, nicht übertrieben – professioneller B2B Look
- `duration: 0.5s`, `ease: "easeOut"` als Standard
- Stagger-Effekte für Listen/Cards: `0.1s` delay

### Performance
- Bilder: Next.js `<Image>` mit WebP/AVIF
- Fonts: `next/font` mit Inter oder ähnlich
- Lazy loading für Sektionen unterhalb des Folds
- Keine externen API-Calls auf der Landingpage (statisch)

## Planungsdokumente

Vor dem Bauen IMMER die relevanten Docs lesen:

| Dokument | Wann lesen |
|---|---|
| [docs/DESIGN.md](docs/DESIGN.md) | Für alle visuellen Entscheidungen |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Beim Aufsetzen des Projekts & Ordnerstruktur |
| [docs/COPY.md](docs/COPY.md) | Für alle Texte und Inhalte |
| [docs/COMPONENTS.md](docs/COMPONENTS.md) | Beim Bauen von Komponenten |
| [docs/SECTIONS.md](docs/SECTIONS.md) | Beim Implementieren einzelner Sektionen |

## Agent-Anweisungen

### Für jeden Agenten gilt:
1. Lies zuerst `CLAUDE.md` (dieses Dokument)
2. Lies dann das relevante Planungsdokument
3. Nutze die definierten Tech-Versionen – keine älteren APIs
4. Halte dich an die Konventionen
5. Mobile first – immer zuerst Mobile testen

### Agent-Aufteilung (empfohlen):
- **Agent 1 – Setup:** Projekt initialisieren, Dependencies, Tailwind/shadcn konfigurieren → lies `ARCHITECTURE.md`
- **Agent 2 – Design System:** Globals.css, Theme, Basis-Komponenten → lies `DESIGN.md`
- **Agent 3 – Sektionen oben:** Hero, TrustBar, Map → lies `SECTIONS.md` + `COPY.md`
- **Agent 4 – Sektionen mitte:** Problem, HowItWorks, LeadQuality → lies `SECTIONS.md` + `COPY.md`
- **Agent 5 – Sektionen unten:** Pilot, FAQ, PartnerForm, Footer → lies `SECTIONS.md` + `COPY.md`
