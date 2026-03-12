# Design System – pv-leads.at

> Visuelle Spezifikationen für die gesamte Landingpage.
> Referenz für jeden Agenten, der UI-Elemente baut.

## Design-Philosophie

- **Clean & Modern** – Kein Spielerei, professionelles B2B
- **Mobile First** – Alles beginnt bei 375px
- **Conversion-optimiert** – Klare visuelle Hierarchie, starke CTAs
- **Vertrauenswürdig** – Seriös wie eine moderne SaaS-Plattform
- **Österreich-Bezug** – Regionale Nähe spürbar machen
- **PV-Branchenidentität** – Sofort erkennbar als Photovoltaik-Plattform

## Branchenvisualisierung – Photovoltaik

Die Seite muss auf den ersten Blick "Photovoltaik" kommunizieren, ohne generisch oder billig zu wirken.

### Visuelle PV-Elemente

1. **Hero – Solarpanel-Grid Hintergrund**
   - Subtiles geometrisches Pattern im Hintergrund, das an Solarzellen-Raster erinnert
   - Nicht fotorealistisch, sondern abstrahiert als SVG-Lines oder CSS-Grid
   - Dunkler Gradient mit feinem Linienraster (wie Solarzellen von oben)
   ```css
   /* Solar Cell Grid Pattern */
   .solar-grid {
     background-image:
       linear-gradient(rgba(5, 196, 164, 0.07) 1px, transparent 1px),
       linear-gradient(90deg, rgba(5, 196, 164, 0.07) 1px, transparent 1px);
     background-size: 40px 40px;
   }
   ```

2. **Sonnen-/Energie-Akzente**
   - Dezente "Sonnenstrahlen" als radiale Gradients hinter Headlines oder Icons
   - Amber/Gold (`accent-400`) für Energie-Highlights
   ```css
   .sun-glow {
     background: radial-gradient(circle at 50% 0%, rgba(251, 191, 36, 0.15), transparent 60%);
   }
   ```

3. **Icon-Stil – Energie & Handwerk**
   - Lucide Icons die PV-Kontext vermitteln: `Sun`, `Zap`, `BatteryCharging`, `Gauge`, `Wrench`
   - Hero-Bereich: Sonnen-Icon oder abstraktes PV-Panel-Icon als großes visuelles Element
   - Trust Bar: Icons mit Energie-Bezug wo möglich

4. **Illustrationen & Grafiken**
   - Stilisiertes Haus mit Solarpanels auf dem Dach als SVG-Illustration
   - In der Lead Quality Sektion: Haus-Querschnitt mit Dach, Panel, Sonne
   - In How it Works: Abstrakte Darstellung von Haus → Plattform → Installateur
   - Farbpalette: Primary-Teal + Amber-Gold + Neutral-Grau

5. **Dach-Silhouetten**
   - Dezente Dach-Konturen als Trenner zwischen Sektionen
   - SVG-Wave/Dach-Shape-Divider zwischen Hero und Trust Bar
   ```tsx
   // Section Divider als Dachform
   <svg viewBox="0 0 1440 60" className="w-full">
     <path d="M0,60 L720,0 L1440,60 Z" fill="currentColor" />
   </svg>
   ```

6. **Map Section – PV-Nachfrage-Visualisierung**
   - Hotspots auf der Österreich-Karte leuchten in Amber/Gold (Sonnenenergie)
   - Pulsierender Glow-Effekt erinnert an Sonnenstrahlen
   - Demand Cards mit kleinem Sonnen-Icon oder PV-Panel-Icon

### Gradient-Palette (PV-spezifisch)

| Name | CSS | Verwendung |
|---|---|---|
| **Solar Gradient** | `from-amber-400 via-amber-500 to-primary-500` | Akzent-Elemente, Highlights |
| **Energy Gradient** | `from-primary-600 to-primary-400` | CTA Hover, aktive States |
| **Sky Gradient** | `from-blue-50 via-white to-primary-50` | Helle Sektions-Hintergründe |
| **Night Gradient** | `from-secondary-950 via-secondary-900 to-secondary-800` | Hero, Map, Footer |

### PV-spezifische Design-Tokens

```css
@theme {
  /* PV Energy Colors */
  --color-solar-glow: rgba(251, 191, 36, 0.15);
  --color-energy-pulse: rgba(5, 196, 164, 0.3);
  --color-panel-grid: rgba(5, 196, 164, 0.07);
}
```

### Was NICHT tun
- ❌ Keine generischen Stock-Fotos von Solarpanels auf grüner Wiese
- ❌ Kein "Öko-Grün" das nach Greenwashing aussieht
- ❌ Keine Comic-artigen Solarpanel-Illustrationen
- ❌ Kein Blatt/Baum/Natur-Klischee
- ❌ Keine überladenen Energie-Infografiken
- ✅ Stattdessen: Abstrakte, geometrische Darstellungen die Technologie und Handwerk verbinden
- ✅ Saubere Linien, die an technische Zeichnungen / Baupläne erinnern
- ✅ Amber/Gold als "Sonnenenergie" Akzent – subtil, nicht dominant

## Farbpalette

### Tailwind v4 CSS-first Config (`globals.css`)

```css
@theme {
  /* Primary – Teal/Grün (Energie, Nachhaltigkeit, Vertrauen) */
  --color-primary-50: #effefa;
  --color-primary-100: #c8fff2;
  --color-primary-200: #91ffe5;
  --color-primary-300: #52f5d3;
  --color-primary-400: #1ee0bc;
  --color-primary-500: #05c4a4;
  --color-primary-600: #009e87;
  --color-primary-700: #007e6d;
  --color-primary-800: #036358;
  --color-primary-900: #075249;
  --color-primary-950: #00332e;

  /* Secondary – Slate/Dunkelblau (Professionalität) */
  --color-secondary-50: #f6f7f9;
  --color-secondary-100: #eceef2;
  --color-secondary-200: #d4d9e3;
  --color-secondary-300: #afb8ca;
  --color-secondary-400: #8491ac;
  --color-secondary-500: #657493;
  --color-secondary-600: #505d7a;
  --color-secondary-700: #424c63;
  --color-secondary-800: #394154;
  --color-secondary-900: #1e2433;
  --color-secondary-950: #141925;

  /* Accent – Amber/Gold (Aufmerksamkeit, Wert) */
  --color-accent-400: #fbbf24;
  --color-accent-500: #f59e0b;
  --color-accent-600: #d97706;

  /* Success – Grün */
  --color-success-500: #22c55e;
  --color-success-600: #16a34a;

  /* Neutral – Grau */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;

  /* Hintergrundfarben */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8fafb;
  --color-bg-dark: #1e2433;
  --color-bg-card: #ffffff;
}
```

### Farbverwendung

| Zweck | Farbe | Klasse |
|---|---|---|
| Primär-CTA | `primary-600` | `bg-primary-600 hover:bg-primary-700` |
| Sekundär-CTA | `secondary-900` | `bg-secondary-900 hover:bg-secondary-800` |
| Headlines | `secondary-900` | `text-secondary-900` |
| Body Text | `secondary-700` | `text-secondary-700` |
| Muted Text | `neutral-500` | `text-neutral-500` |
| Section BG alternierend | `bg-primary` / `bg-secondary` | Weiß / Hellgrau wechselnd |
| Hero BG | Gradient | `bg-gradient-to-br from-secondary-950 to-secondary-800` |
| Trust Icons | `primary-600` | `text-primary-600` |
| Karte/Map BG | `secondary-950` | Dunkler Hintergrund |
| Demand Cards | `bg-card` mit Border | Weiß mit `border-neutral-200` |

## Typografie

### Font

```css
@theme {
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;
}
```

Nutze `next/font` für optimales Loading:
```tsx
import { Inter } from 'next/font/google'
const inter = Inter({ subsets: ['latin'] })
```

### Größen-Skala

| Element | Mobile | Desktop | Gewicht | Klasse |
|---|---|---|---|---|
| Hero Headline | 36px / `text-4xl` | 60px / `text-6xl` | 800 `font-extrabold` | `text-4xl md:text-5xl lg:text-6xl font-extrabold` |
| Section Headline | 28px / `text-3xl` | 40px / `text-4xl` | 700 `font-bold` | `text-3xl md:text-4xl font-bold` |
| Section Subheadline | 18px / `text-lg` | 20px / `text-xl` | 400 `font-normal` | `text-lg md:text-xl` |
| Card Title | 18px / `text-lg` | 20px / `text-xl` | 600 `font-semibold` | `text-lg md:text-xl font-semibold` |
| Body | 16px / `text-base` | 16px / `text-base` | 400 | `text-base` |
| Small / Label | 14px / `text-sm` | 14px / `text-sm` | 500 | `text-sm font-medium` |
| Overline / Tag | 12px / `text-xs` | 14px / `text-sm` | 600 | `text-xs md:text-sm font-semibold uppercase tracking-wider` |

### Zeilenhöhe
- Headlines: `leading-tight` (1.25)
- Body: `leading-relaxed` (1.625)
- Cards: `leading-normal` (1.5)

## Spacing

### Section Padding
- Mobile: `py-16 px-4` (64px vertikal, 16px horizontal)
- Tablet: `md:py-20 md:px-6`
- Desktop: `lg:py-24 lg:px-8`

### Container
```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```
- Max-Width: `1280px` (`max-w-7xl`)
- Content-Max für Text: `max-w-3xl` (768px) für zentrierten Copy-Text

### Abstände zwischen Elementen
| Zwischen | Abstand |
|---|---|
| Section Headline → Subheadline | `mt-4` |
| Section Headline → Content | `mt-12` |
| Cards untereinander (Grid Gap) | `gap-6 md:gap-8` |
| Innerhalb Card | `p-6 md:p-8` |
| CTA Buttons nebeneinander | `gap-4` |
| Trust Bar Items | `gap-8 md:gap-12` |

## Komponenten-Styles

### Buttons

#### Primär CTA
```tsx
className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5"
```

#### Sekundär CTA
```tsx
className="inline-flex items-center justify-center rounded-xl border-2 border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
```

#### Sticky Mobile CTA (fixed bottom)
```tsx
className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 p-4 backdrop-blur-md md:hidden"
```

### Cards

#### Standard Card
```tsx
className="rounded-2xl border border-neutral-200 bg-white p-6 md:p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
```

#### Feature Card (mit Icon)
```tsx
className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6 md:p-8"
```

#### Demand Card (Map Section)
```tsx
className="rounded-xl border border-primary-200/50 bg-white p-4 shadow-md"
```

### Badges / Tags
```tsx
className="inline-flex items-center rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700"
```

### Section Header Pattern
```tsx
<div className="mx-auto max-w-3xl text-center">
  <span className="text-xs md:text-sm font-semibold uppercase tracking-wider text-primary-600">
    Overline Text
  </span>
  <h2 className="mt-3 text-3xl md:text-4xl font-bold text-secondary-900">
    Section Headline
  </h2>
  <p className="mt-4 text-lg text-secondary-600">
    Beschreibender Subtext hier.
  </p>
</div>
```

### Form Inputs
```tsx
className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-secondary-900 placeholder:text-neutral-400 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
```

## Schatten

| Typ | Klasse | Verwendung |
|---|---|---|
| Subtle | `shadow-sm` | Ruhende Cards |
| Medium | `shadow-md` | Hover Cards |
| Elevated | `shadow-lg` | CTAs, aktive Elemente |
| CTA Glow | `shadow-lg shadow-primary-600/25` | Primär-Buttons |
| Map Cards | `shadow-md` | Demand Cards auf Karte |

## Border Radius

| Element | Radius | Klasse |
|---|---|---|
| Buttons | 12px | `rounded-xl` |
| Cards | 16px | `rounded-2xl` |
| Input Fields | 12px | `rounded-xl` |
| Badges | Full | `rounded-full` |
| Map Container | 24px | `rounded-3xl` |
| Images | 16px | `rounded-2xl` |

## Animationen (Motion 12.x)

### Scroll Reveal (Standard)
```tsx
import { motion, useInView } from "motion/react"

// Fade Up
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}
```

### Stagger Container
```tsx
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
}
```

### Map Pulse Animation (für Hotspots)
```tsx
const pulse = {
  scale: [1, 1.2, 1],
  opacity: [0.7, 1, 0.7],
  transition: { duration: 2, repeat: Infinity }
}
```

### Regeln
- Keine Animation im Hero (sofort sichtbar)
- Alle anderen Sektionen: Fade-Up bei Scroll
- Cards: Stagger-Effekt (nacheinander erscheinen)
- Map Pins: Subtiles Pulsieren
- Hover-Effekte: `transition-all` mit 200ms
- **Kein Parallax, kein Slide-In von der Seite** – clean und professionell

## Österreich-Karte (Map Section)

### Darstellung
- SVG-basierte stilisierte Karte von Österreich
- Dunkler Hintergrund (`secondary-950`)
- Bundesländer als dezente Pfade mit `stroke-secondary-700`
- Hotspot-Pins an: Wien, Graz, Linz, Innsbruck, Dornbirn, Salzburg
- Pins: `primary-500` Kreise mit Pulse-Animation
- Demand Cards neben der Karte (Desktop) / unter der Karte (Mobile)

### Kartenfarben
- Landmasse: `fill-secondary-800/50`
- Grenzen: `stroke-secondary-600`
- Hotspots: `fill-primary-500`
- Glow: `shadow-primary-500/30`

## Responsive Verhalten

### Mobile (< 768px)
- Single-Column Layout
- Sticky CTA am unteren Bildschirmrand
- Hamburger Menu (wenn nötig, bei Single Page eher nicht)
- Map: Volle Breite, Cards darunter als horizontaler Scroll
- Kleinere Headlines, weniger Padding
- Trust Bar: 2x2 Grid statt 4 Spalten

### Tablet (768px – 1024px)
- 2-Column Grids wo sinnvoll
- Trust Bar: 4 Spalten
- Map + Cards Side by Side beginnt

### Desktop (> 1024px)
- Volle Layouts, Multi-Column
- Map + Cards nebeneinander
- Maximaler Container: 1280px zentriert
- Großzügiger Whitespace

## Bildsprache

- Keine Stock-Fotos von generischen Solarpanels
- Eher: Abstrakte Grafiken, Illustrationen, Daten-Visualisierungen
- SVG-Illustrationen bevorzugt (skalierbar, leicht)
- Falls Bilder nötig: österreichische Häuser/Dächer, realistisch
- Hero: Kein Bild nötig – Gradient + Typography reicht
