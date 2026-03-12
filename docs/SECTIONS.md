# Sektionen Bauplan – pv-leads.at

> Sektion-für-Sektion Implementierungsanleitung.
> Jede Sektion enthält: Layout, Verhalten, CSS-Klassen und Referenzen zu anderen Docs.

---

## Reihenfolge & BG-Wechsel

| # | Sektion | Hintergrund | Anchor ID |
|---|---|---|---|
| 1 | Hero | Dunkel (Gradient) | `#hero` |
| 2 | Trust Bar | Weiß + Border | `#trust` |
| 3 | Regionale Map | Dunkel (`secondary-950`) | `#regionale-nachfrage` |
| 4 | Problem | Hellgrau (`bg-secondary`) | `#problem` |
| 5 | How it Works | Weiß | `#how-it-works` |
| 6 | Lead Quality | Hellgrau (`bg-secondary`) | `#lead-quality` |
| 7 | Pilot Program | Primary Tint (Gradient) | `#pilot` |
| 8 | FAQ | Weiß | `#faq` |
| 9 | Partner Form | Hellgrau (`bg-secondary`) | `#partner-form` |
| 10 | Footer | Dunkel (`secondary-950`) | – |

---

## Sektion 1: Hero

### Layout
```
┌──────────────────────────────────────┐
│         [Overline Badge]             │
│                                      │
│     Qualifizierte PV-Anfragen        │
│     aus Ihrer Region —               │
│     ohne Streuverluste               │
│                                      │
│     Subheadline Text hier            │
│     zwei Zeilen max                  │
│                                      │
│  [Primär CTA]    [Sekundär CTA]      │
│                                      │
│  ✓ Pilotstart  ✓ Regional  ✓ Max 3   │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
// Äußerer Container
<section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-secondary-950 via-secondary-900 to-secondary-800">

  {/* Solar Cell Grid Pattern – PV-Branchenidentität */}
  <div className="absolute inset-0" style={{
    backgroundImage: 'linear-gradient(rgba(5,196,164,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(5,196,164,0.07) 1px, transparent 1px)',
    backgroundSize: '40px 40px'
  }} />
  {/* Subtiler Sonnen-Glow oben rechts */}
  <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

  {/* Content Container */}
  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">

    {/* Overline Badge */}
    <span className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 text-sm font-medium text-primary-400">
      Für Photovoltaik-Installateure in Österreich
    </span>

    {/* Headline */}
    <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
      Qualifizierte PV-Anfragen aus Ihrer Region
      <span className="text-primary-400"> — ohne Streuverluste</span>
    </h1>

    {/* Subheadline */}
    <p className="mt-6 mx-auto max-w-2xl text-lg md:text-xl text-secondary-300 leading-relaxed">
      ...
    </p>

    {/* CTA Buttons */}
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      <a href="#partner-form" className="...primary button...">
        Kostenlose Test-Leads sichern
      </a>
      <a href="#how-it-works" className="...secondary button...">
        So funktioniert's ↓
      </a>
    </div>

    {/* Trust Hints */}
    <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-secondary-400">
      <span>✓ Kostenloser Pilotstart</span>
      <span>✓ Regionale Anfragen</span>
      <span>✓ Max. 3 Anbieter pro Lead</span>
    </div>
  </div>
</section>
```

### Verhalten
- Keine Scroll-Animation (instant render)
- Smooth-scroll für beide CTAs
- Mobile: Buttons stacked (`flex-col`)
- Desktop: Buttons nebeneinander (`sm:flex-row`)
- Min-Height: `90vh` (nicht 100vh, damit nächste Sektion sichtbar angedeutet wird)

### Referenzen
- Copy: [COPY.md → Sektion 1](COPY.md#1-hero-section)
- Design: [DESIGN.md → Buttons](DESIGN.md#buttons)

---

## Sektion 2: Trust Bar

### Layout
```
┌──────────────────────────────────────┐
│  [🏠 Icon]    [📍 Icon]    [👥 Icon]    [🚀 Icon]  │
│  Eigentümer   Regional    Max 3      Pilot      │
│  Nur Eigen..  Aus Ihrem.. Kein Mas.. Erste Pa.. │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section className="border-y border-neutral-200 bg-white py-8 md:py-12">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
      {items.map(item => (
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-secondary-900">{item.title}</h3>
          <p className="mt-1 text-xs text-secondary-500">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

### Verhalten
- Kein Scroll-Reveal (direkt unter Hero, schnell sichtbar)
- Mobile: 2×2 Grid
- Desktop: 4 Spalten

---

## Sektion 3: Regionale Nachfrage-Map

### Layout Desktop
```
┌──────────────────────────────────────┐
│          [Overline]                  │
│     Echte Nachfrage in Ihrer Region  │
│          [Subheadline]               │
│                                      │
│  ┌────────────────┐ ┌──────────────┐ │
│  │                │ │ DemandCard 1 │ │
│  │   Österreich   │ │ DemandCard 2 │ │
│  │   SVG Map      │ │ DemandCard 3 │ │
│  │   mit Pins     │ │ DemandCard 4 │ │
│  │                │ │ DemandCard 5 │ │
│  └────────────────┘ └──────────────┘ │
│                                      │
│  *Beispielhafte Darstellung...*      │
└──────────────────────────────────────┘
```

### Layout Mobile
```
┌──────────────────────┐
│     [Header]         │
│                      │
│  ┌────────────────┐  │
│  │ Österreich Map │  │
│  │   (full width) │  │
│  └────────────────┘  │
│                      │
│  [Card1] [Card2] ... │  ← horizontal scroll
│                      │
└──────────────────────┘
```

### CSS-Struktur
```tsx
<section id="regionale-nachfrage" className="bg-secondary-950 py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <SectionHeader light overline="Live-Nachfrage" title="..." />

    <div className="mt-12 grid lg:grid-cols-5 gap-8">
      {/* Map – nimmt 3/5 Spalten */}
      <div className="lg:col-span-3">
        <div className="rounded-3xl bg-secondary-900/50 border border-secondary-700/30 p-6 md:p-8">
          <AustriaMap hotspots={hotspots} />
        </div>
      </div>

      {/* Cards – nimmt 2/5 Spalten */}
      <div className="lg:col-span-2 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
        {demandCards.map(card => (
          <DemandCard key={card.id} {...card} />
        ))}
      </div>
    </div>

    <p className="mt-6 text-center text-xs text-secondary-500 italic">
      Beispielhafte Darstellung...
    </p>
  </div>
</section>
```

### DemandCard Struktur
```tsx
<div className="min-w-[260px] lg:min-w-0 rounded-xl border border-primary-500/20 bg-white p-4 shadow-md">
  <div className="flex items-center gap-2">
    <MapPin className="h-4 w-4 text-primary-500" />
    <span className="text-sm font-semibold text-secondary-900">{region}</span>
  </div>
  <div className="mt-3 space-y-1.5">
    <div className="flex items-center gap-2 text-xs text-secondary-600">
      <Home className="h-3.5 w-3.5" /> {buildingType}
    </div>
    <div className="flex items-center gap-2 text-xs text-secondary-600">
      <Ruler className="h-3.5 w-3.5" /> {detail}
    </div>
    <div className="flex items-center gap-2 text-xs text-primary-600 font-medium">
      <CheckCircle className="h-3.5 w-3.5" /> Eigentümer ✓
    </div>
  </div>
</div>
```

### AustriaMap SVG
- Verwende ein vereinfachtes SVG von Österreich mit Bundesland-Grenzen
- Kein Google Maps, kein Leaflet – rein statisch SVG
- Pins als `<circle>` Elemente an festen Koordinaten
- Pulse-Animation via Motion auf den Pins
- Hotspot-Positionen (ungefähre SVG-Koordinaten in %):

| Stadt | X% | Y% |
|---|---|---|
| Dornbirn | 8% | 55% |
| Innsbruck | 22% | 60% |
| Salzburg | 38% | 45% |
| Linz | 52% | 30% |
| Graz | 62% | 70% |
| Wien | 82% | 35% |

---

## Sektion 4: Problem

### Layout
```
┌──────────────────────────────────────┐
│         [SectionHeader]              │
│                                      │
│  ┌────────────┐  ┌────────────┐      │
│  │  💰 Teure  │  │  👤 Unqual.│      │
│  │  Werbung   │  │  Anfragen  │      │
│  └────────────┘  └────────────┘      │
│  ┌────────────┐  ┌────────────┐      │
│  │  📉 Keine  │  │  ⏰ Zeit-  │      │
│  │  Planbar.  │  │  verlust   │      │
│  └────────────┘  └────────────┘      │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section id="problem" className="bg-neutral-50 py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <SectionHeader overline="Das Problem" title="..." description="..." />

    <div className="mt-12 grid md:grid-cols-2 gap-6 md:gap-8">
      {painPoints.map((point, i) => (
        <AnimatedCard key={i} delay={i * 0.1} variant="feature">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <point.icon className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-secondary-900">{point.title}</h3>
          <p className="mt-2 text-secondary-600 leading-relaxed">{point.text}</p>
        </AnimatedCard>
      ))}
    </div>
  </div>
</section>
```

### Besonderheiten
- Icons in Rot-Tönen (pain = rot), nicht Primary-Grün
- Stagger-Animation: Cards erscheinen nacheinander
- Mobile: 1 Spalte, Desktop: 2×2

---

## Sektion 5: How It Works

### Layout
```
┌──────────────────────────────────────┐
│         [SectionHeader]              │
│                                      │
│  ┌──────┐    ┌──────┐    ┌──────┐   │
│  │  01  │--->│  02  │--->│  03  │   │
│  │ Icon │    │ Icon │    │ Icon │   │
│  │Title │    │Title │    │Title │   │
│  │ Text │    │ Text │    │ Text │   │
│  └──────┘    └──────┘    └──────┘   │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section id="how-it-works" className="bg-white py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <SectionHeader overline="So funktioniert's" title="..." description="..." />

    <div className="mt-12 grid md:grid-cols-3 gap-8 md:gap-12">
      {steps.map((step, i) => (
        <AnimatedCard key={i} delay={i * 0.15}>
          <div className="text-center">
            {/* Große Nummer */}
            <span className="text-5xl font-extrabold text-primary-200">
              {step.number}
            </span>
            {/* Icon */}
            <div className="mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-primary-600">
              <step.icon className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-secondary-900">{step.title}</h3>
            <p className="mt-3 text-secondary-600 leading-relaxed">{step.text}</p>
          </div>
        </AnimatedCard>
      ))}
    </div>
  </div>
</section>
```

### Besonderheiten
- Verbindungslinie zwischen Steps (optional, via CSS `border-dashed` oder SVG)
- Mobile: Vertikal gestapelt
- Große Nummern als Hintergrund-Element

---

## Sektion 6: Lead Quality

### Layout
```
┌──────────────────────────────────────┐
│         [SectionHeader]              │
│                                      │
│  ┌──────┐ ┌──────┐ ┌──────┐        │
│  │✓ Geb.│ │✓ Eig.│ │✓ Dach│        │
│  └──────┘ └──────┘ └──────┘        │
│  ┌──────┐ ┌──────┐ ┌──────┐        │
│  │✓ Deck│ │✓ Fläc│ │✓ kWh │        │
│  └──────┘ └──────┘ └──────┘        │
│  ┌──────┐ ┌──────┐ ┌──────┐        │
│  │✓ Reg.│ │✓ Kont│ │✓ Zeit│        │
│  └──────┘ └──────┘ └──────┘        │
│                                      │
│  [DSGVO Hinweis]                     │
└──────────────────────────────────────┘
```

### CSS-Struktur
- 3×3 Grid (mobile: 1 Spalte, tablet: 2 Spalten)
- Jedes Item als kleine Card mit Icon, Label, Beschreibung
- CheckCircle Icon in Primary-Grün

---

## Sektion 7: Pilot Program

### Layout
```
┌──────────────────────────────────────┐
│  ┌────────────────────────────────┐  │
│  │       [SectionHeader]          │  │
│  │                                │  │
│  │  ✓ Kostenlose Test-Leads       │  │
│  │  ✓ Kein Vertrag                │  │
│  │  ✓ Bevorzugte Regionsauswahl   │  │
│  │  ✓ Direkte Feedback-Linie      │  │
│  │                                │  │
│  │  [====== CTA Button ======]    │  │
│  │                                │  │
│  │  [Limitiert auf 20 Partner]    │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section id="pilot" className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100/50">
  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
    <SectionHeader overline="Pilotprogramm" title="..." description="..." />

    <div className="mt-10 mx-auto max-w-xl text-left space-y-4">
      {benefits.map(benefit => (
        <div className="flex gap-3">
          <CheckCircle className="h-6 w-6 text-primary-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-secondary-900">{benefit.title}</h4>
            <p className="text-sm text-secondary-600">{benefit.text}</p>
          </div>
        </div>
      ))}
    </div>

    <a href="#partner-form" className="mt-10 inline-flex ...primary CTA...">
      Jetzt Pilotpartner werden
    </a>

    <p className="mt-4 text-sm text-secondary-500">
      Limitiert auf die ersten 20 Partnerbetriebe pro Bundesland.
    </p>
  </div>
</section>
```

### Besonderheiten
- Leichter Primary-Gradient als Hintergrund (hebt sich ab)
- Keine aggressive Scarcity – seriöse Limitierung
- CTA scrollt zu Partner-Form

---

## Sektion 8: FAQ

### Layout
```
┌──────────────────────────────────────┐
│         [SectionHeader]              │
│                                      │
│  ┌────────────────────────────┐      │
│  │ ▸ Wie werden Leads vert.?  │      │
│  ├────────────────────────────┤      │
│  │ ▸ Wie viele Anbieter ...?  │      │
│  ├────────────────────────────┤      │
│  │ ▸ Welche Regionen ...?     │      │
│  ├────────────────────────────┤      │
│  │ ▸ Was passiert nach ...?   │      │
│  ├────────────────────────────┤      │
│  │ ▸ Wie schnell ...?         │      │
│  ├────────────────────────────┤      │
│  │ ▸ DSGVO-konform?           │      │
│  ├────────────────────────────┤      │
│  │ ▸ Software nötig?          │      │
│  └────────────────────────────┘      │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section id="faq" className="bg-white py-16 md:py-24">
  <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
    <SectionHeader overline="Häufige Fragen" title="..." />

    <Accordion type="single" collapsible className="mt-12">
      {faqItems.map((item, i) => (
        <AccordionItem key={i} value={`item-${i}`}>
          <AccordionTrigger className="text-left text-base font-medium text-secondary-900">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-secondary-600 leading-relaxed">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
</section>
```

### Besonderheiten
- shadcn/ui Accordion Komponente
- `type="single" collapsible` – nur eine Frage gleichzeitig offen
- Max-width `max-w-3xl` für Lesbarkeit

---

## Sektion 9: Partner Form

### Layout Desktop
```
┌──────────────────────────────────────┐
│                                      │
│  ┌──────────────┐ ┌──────────────┐   │
│  │ [Header]     │ │ Firmenname   │   │
│  │              │ │ Ansprechp.   │   │
│  │ Trust Points │ │ E-Mail       │   │
│  │ ✓ 48h        │ │ Telefon      │   │
│  │ ✓ Kostenlos  │ │ Region       │   │
│  │ ✓ DSGVO      │ │ Website      │   │
│  │              │ │ [✓ DSGVO]    │   │
│  │              │ │ [== CTA ==]  │   │
│  └──────────────┘ └──────────────┘   │
│                                      │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<section id="partner-form" className="bg-neutral-50 py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

      {/* Linke Seite: Info */}
      <div>
        <SectionHeader align="left" overline="Partner werden" title="..." description="..." />
        {/* Trust Punkte */}
      </div>

      {/* Rechte Seite: Formular */}
      <div className="rounded-2xl bg-white p-6 md:p-8 shadow-lg border border-neutral-200">
        <PartnerRegistrationForm />
      </div>

    </div>
  </div>
</section>
```

### Formular-Felder
- Alle Felder mit `Label` + `Input` (shadcn)
- 2-Spalten für Name/Firma auf Desktop
- Volle Breite auf Mobile
- DSGVO-Checkbox (shadcn Checkbox)
- Submit-Button: Volle Breite, Primary-Farbe
- Error/Success States inline

---

## Sektion 10: Footer

### Layout
```
┌──────────────────────────────────────┐
│  Logo & Desc  │  Links  │  Kontakt  │
│               │         │           │
│  PV-Leads.at  │  So fu. │  E-Mail   │
│  Qualifiz...  │  Quali. │  Tel.     │
│               │  Pilot  │           │
│               │  FAQ    │  Rechts:  │
│               │         │  Impress. │
│               │         │  Datensch.│
├──────────────────────────────────────┤
│  © 2026 PV-Leads.at                 │
└──────────────────────────────────────┘
```

### CSS-Struktur
```tsx
<footer className="bg-secondary-950 text-secondary-300 py-12 md:py-16">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Spalten */}
    </div>
    <div className="mt-12 border-t border-secondary-800 pt-8 text-center text-sm text-secondary-500">
      © 2026 PV-Leads.at – Alle Rechte vorbehalten.
    </div>
  </div>
</footer>
```

---

## Implementierungs-Reihenfolge (empfohlen)

### Phase 1: Foundation
1. Projekt mit `create-next-app` aufsetzen
2. Tailwind v4 Theme konfigurieren (`globals.css`)
3. shadcn/ui installieren & konfigurieren
4. Shared Components bauen: `SectionWrapper`, `SectionHeader`, `AnimatedCard`
5. `data/content.ts` mit allen Texten anlegen
6. `lib/animations.ts` mit Motion Variants

### Phase 2: Sektionen (parallelisierbar)
- Agent A: Hero + TrustBar + StickyCTA
- Agent B: RegionalMap (inkl. AustriaMap SVG)
- Agent C: Problem + HowItWorks + LeadQuality
- Agent D: Pilot + FAQ + PartnerForm + Footer

### Phase 3: Polish
1. Responsive Testing (375px, 768px, 1024px, 1440px)
2. Animationen fine-tunen
3. Accessibility Check (Fokus, Kontrast, ARIA)
4. Lighthouse Audit
5. Meta Tags & SEO finalisieren
6. Formular-Anbindung (Formspree oder API)
