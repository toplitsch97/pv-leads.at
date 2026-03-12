import {
  Shield,
  MapPin,
  Users,
  Rocket,
  CircleDollarSign,
  UserX,
  CalendarX2,
  Clock,
  ClipboardCheck,
  ShieldCheck,
  Send,
  Home,
  CheckCircle2,
  FileCheck,
  Building2,
  Ruler,
  Zap,
  Mail,
  Phone,
  Calendar,
} from "lucide-react"
import type {
  TrustItem,
  DemandCard,
  Hotspot,
  PainPoint,
  Step,
  DataPoint,
  Benefit,
  FaqItem,
  FormField,
  FooterColumn,
} from "@/types"

export const siteContent = {
  hero: {
    overline: "Für Photovoltaik-Installateure in Österreich",
    headline: "Qualifizierte PV-Anfragen aus Ihrer Region — ohne Streuverluste",
    subheadline:
      "Erhalten Sie vorqualifizierte Kundenanfragen von Eigentümern, die aktiv eine Photovoltaik-Anlage planen. Regional zugeordnet, vorgeprüft und an maximal 3 Fachbetriebe vermittelt.",
    primaryCta: "Kostenlose Test-Leads sichern",
    secondaryCta: "So funktioniert's ↓",
    trustHints: [
      "Kostenloser Pilotstart",
      "Regionale Anfragen",
      "Max. 3 Anbieter pro Lead",
    ],
  },

  trustBar: {
    items: [
      {
        icon: Shield,
        title: "Nur Eigentümer-Leads",
        description: "Keine Mieter, keine unqualifizierten Anfragen",
      },
      {
        icon: MapPin,
        title: "Regionale Zuordnung",
        description: "Anfragen aus Ihrem Einzugsgebiet",
      },
      {
        icon: Users,
        title: "Max. 3 Anbieter",
        description: "Kein Massenversand – faire Chancen",
      },
      {
        icon: Rocket,
        title: "Pilotprogramm",
        description: "Erste Partner starten kostenlos",
      },
    ] as TrustItem[],
  },

  map: {
    overline: "Live-Nachfrage",
    headline: "Echte Nachfrage in Ihrer Region",
    subheadline:
      "Österreichweit suchen Eigentümer aktiv nach Photovoltaik-Lösungen. Sehen Sie, wo die Anfragen entstehen – und sichern Sie sich Leads aus Ihrem Gebiet.",
    disclaimer:
      "Beispielhafte Darstellung aktueller Nachfrage. Keine personenbezogenen Daten.",
    hotspots: [
      { id: "dornbirn", name: "Dornbirn", x: 8, y: 55 },
      { id: "innsbruck", name: "Innsbruck", x: 22, y: 58 },
      { id: "salzburg", name: "Salzburg", x: 38, y: 45 },
      { id: "linz", name: "Linz", x: 50, y: 35 },
      { id: "graz", name: "Graz", x: 58, y: 65 },
      { id: "wien", name: "Wien", x: 78, y: 30 },
    ] as Hotspot[],
    demandCards: [
      {
        id: "1",
        region: "Dornbirn",
        bundesland: "Vorarlberg",
        buildingType: "Einfamilienhaus",
        detail: "4.000–6.000 kWh/Jahr",
        isOwner: true,
      },
      {
        id: "2",
        region: "Innsbruck",
        bundesland: "Tirol",
        buildingType: "Einfamilienhaus",
        detail: "Ziegeldach, Südausrichtung",
        isOwner: true,
      },
      {
        id: "3",
        region: "Graz Umgebung",
        bundesland: "Steiermark",
        buildingType: "Einfamilienhaus",
        detail: "40–60 m² Dachfläche",
        isOwner: true,
      },
      {
        id: "4",
        region: "Linz",
        bundesland: "Oberösterreich",
        buildingType: "Zweifamilienhaus",
        detail: "6.000–8.000 kWh/Jahr",
        isOwner: true,
      },
      {
        id: "5",
        region: "Wien Umgebung",
        bundesland: "Niederösterreich",
        buildingType: "Einfamilienhaus",
        detail: "60–100 m² Dachfläche",
        isOwner: true,
      },
    ] as DemandCard[],
  },

  problem: {
    overline: "Das Problem",
    headline: "Warum klassische Leadgewinnung Installateure frustriert",
    subheadline:
      "Sie kennen das: Hohe Werbekosten, unbrauchbare Kontakte und keine Planbarkeit. Die meisten Kanäle liefern Quantität statt Qualität.",
    painPoints: [
      {
        icon: CircleDollarSign,
        title: "Teure Werbung ohne Garantie",
        text: "Google Ads, Social Media, Portale – die Kosten steigen, aber die Qualität der Anfragen sinkt. Jeder Klick kostet, aber kaum einer konvertiert.",
      },
      {
        icon: UserX,
        title: "Unqualifizierte Anfragen",
        text: "Mieter, Preisvergleicher, Informationssammler – ein Großteil der Kontakte hat weder ein eigenes Dach noch eine konkrete Kaufabsicht.",
      },
      {
        icon: CalendarX2,
        title: "Keine Planbarkeit",
        text: "Mal kommen 20 Anfragen in einer Woche, mal wochenlang nichts. Ohne stabile Leadquelle ist Kapazitätsplanung ein Glücksspiel.",
      },
      {
        icon: Clock,
        title: "Zeitverlust durch Nachfassen",
        text: "Stunden gehen drauf, um Kontakte zu qualifizieren, die nie zu einem Angebot führen. Zeit, die Ihnen auf der Baustelle fehlt.",
      },
    ] as PainPoint[],
  },

  howItWorks: {
    overline: "So funktioniert's",
    headline: "In 3 Schritten zu qualifizierten Anfragen",
    subheadline:
      "Kein Aufwand für Sie – wir übernehmen Qualifizierung und regionale Zuordnung.",
    steps: [
      {
        number: "01",
        icon: ClipboardCheck,
        title: "Eigentümer stellt Anfrage",
        text: "Ein Hauseigentümer in Österreich füllt unseren Bedarfscheck aus und gibt an, dass er eine PV-Anlage plant. Wir erfassen alle relevanten Projektdaten.",
      },
      {
        number: "02",
        icon: ShieldCheck,
        title: "Anfrage wird vorqualifiziert",
        text: "Wir prüfen Eigentümerstatus, Dacheignung und Kaufbereitschaft. Nur qualifizierte Anfragen werden regional Ihrem Einzugsgebiet zugeordnet.",
      },
      {
        number: "03",
        icon: Send,
        title: "Sie erhalten den Lead",
        text: "Der qualifizierte Lead wird an maximal 3 passende Installationsbetriebe in der Region vermittelt. Sie kontaktieren den Interessenten direkt.",
      },
    ] as Step[],
  },

  leadQuality: {
    overline: "Leadqualität",
    headline: "Das erhalten Sie pro Anfrage",
    subheadline:
      "Jeder Lead enthält vorqualifizierte Projektdaten – damit Sie sofort einschätzen können, ob ein Angebot lohnt.",
    dataPoints: [
      {
        icon: Home,
        label: "Gebäudetyp",
        description: "Einfamilienhaus, Zweifamilienhaus, Mehrfamilienhaus",
      },
      {
        icon: ShieldCheck,
        label: "Eigentümerstatus",
        description: "Bestätigt – nur Eigentümer",
      },
      {
        icon: Building2,
        label: "Dachform",
        description: "Satteldach, Flachdach, Pultdach, etc.",
      },
      {
        icon: FileCheck,
        label: "Dacheindeckung",
        description: "Ziegel, Metall, Bitumen, etc.",
      },
      {
        icon: Ruler,
        label: "Dachfläche",
        description: "Geschätzte nutzbare Fläche in m²",
      },
      {
        icon: Zap,
        label: "Stromverbrauch",
        description: "Jährlicher Verbrauch in kWh",
      },
      {
        icon: MapPin,
        label: "Region",
        description: "PLZ und Ort",
      },
      {
        icon: Mail,
        label: "Kontaktdaten",
        description: "Name, E-Mail, Telefon",
      },
      {
        icon: Calendar,
        label: "Zeitrahmen",
        description: "Wann soll die Anlage realisiert werden",
      },
    ] as DataPoint[],
    hint: "Alle Leads werden nach DSGVO-konformen Standards erfasst. Der Eigentümer stimmt der Weitergabe seiner Daten ausdrücklich zu.",
  },

  pilot: {
    overline: "Pilotprogramm",
    headline: "Starten Sie kostenlos – ohne Risiko",
    subheadline:
      "Wir suchen ausgewählte Partnerbetriebe für unser Pilotprogramm. Als einer der ersten Partner profitieren Sie von besonderen Konditionen.",
    benefits: [
      {
        title: "Kostenlose Test-Leads",
        text: "Erhalten Sie Ihre ersten Leads ohne Kosten, um die Qualität selbst zu bewerten.",
      },
      {
        title: "Kein Vertrag, keine Bindung",
        text: "Testen Sie unverbindlich. Wenn die Leads nicht überzeugen, entstehen Ihnen keine Kosten.",
      },
      {
        title: "Bevorzugte Regionsauswahl",
        text: "Als Pilotpartner wählen Sie zuerst, welche Regionen Sie abdecken möchten.",
      },
      {
        title: "Direkte Feedback-Linie",
        text: "Gestalten Sie als Pilotpartner aktiv mit, wie die Plattform funktioniert.",
      },
    ] as Benefit[],
    cta: "Jetzt Pilotpartner werden",
    limitBadge: "Limitiert auf die ersten 20 Partnerbetriebe pro Bundesland.",
  },

  faq: {
    overline: "Häufige Fragen",
    headline: "Antworten auf Ihre wichtigsten Fragen",
    items: [
      {
        question: "Wie werden die Leads verteilt?",
        answer:
          "Jede qualifizierte Anfrage wird anhand von Region und Verfügbarkeit an maximal 3 Installationsbetriebe vermittelt. So haben Sie faire Chancen ohne Massenkonkurrenz.",
      },
      {
        question: "Wie viele Anbieter erhalten denselben Lead?",
        answer:
          "Maximal 3. Das ist unser Versprechen. Wir verkaufen Leads nicht an 10 oder 20 Betriebe wie viele andere Plattformen.",
      },
      {
        question: "Welche Regionen sind verfügbar?",
        answer:
          "Wir starten mit den nachfragestärksten Regionen in Österreich: Vorarlberg, Tirol, Oberösterreich, Steiermark, Wien und Umgebung, Niederösterreich. Weitere Regionen folgen laufend.",
      },
      {
        question: "Was passiert nach der Pilotphase?",
        answer:
          "Nach der Pilotphase bieten wir ein faires Pay-per-Lead Modell an. Sie zahlen nur für Leads, die Sie tatsächlich erhalten. Keine monatlichen Fixkosten, keine Mindestabnahme.",
      },
      {
        question: "Wie schnell kann ich starten?",
        answer:
          "Nach Ihrer Anmeldung melden wir uns innerhalb von 48 Stunden bei Ihnen. Sobald Ihr Profil eingerichtet ist, können Sie sofort Leads aus Ihrer Region erhalten.",
      },
      {
        question: "Sind die Leads DSGVO-konform?",
        answer:
          "Ja. Alle Eigentümer stimmen der Datenweitergabe ausdrücklich zu. Wir arbeiten nach höchsten Datenschutzstandards.",
      },
      {
        question: "Muss ich Software installieren oder etwas integrieren?",
        answer:
          "Nein. Sie erhalten Leads per E-Mail und optional per SMS. Keine App, keine Software, kein Aufwand.",
      },
    ] as FaqItem[],
  },

  partnerForm: {
    overline: "Partner werden",
    headline: "Jetzt als Partner vormerken",
    subheadline:
      "Sichern Sie sich Ihren Platz im Pilotprogramm. Wir melden uns innerhalb von 48 Stunden bei Ihnen.",
    cta: "Jetzt als Partner vormerken",
    hint: "Kostenlos & unverbindlich. Wir melden uns innerhalb von 48 Stunden.",
    privacy:
      "Mit dem Absenden stimmen Sie unserer Datenschutzerklärung zu. Ihre Daten werden ausschließlich zur Kontaktaufnahme verwendet.",
    fields: [
      {
        name: "company",
        label: "Firmenname",
        placeholder: "z. B. Solar Meier GmbH",
        required: true,
      },
      {
        name: "contact",
        label: "Ansprechpartner",
        placeholder: "Vor- und Nachname",
        required: true,
      },
      {
        name: "email",
        label: "E-Mail",
        placeholder: "office@solarmeier.at",
        required: true,
        type: "email",
      },
      {
        name: "phone",
        label: "Telefonnummer",
        placeholder: "+43 ...",
        required: true,
        type: "tel",
      },
      {
        name: "region",
        label: "Region / Einsatzgebiet",
        placeholder: "z. B. Vorarlberg, Tirol",
        required: true,
      },
      {
        name: "website",
        label: "Website (optional)",
        placeholder: "www.solarmeier.at",
        required: false,
        type: "url",
      },
    ] as FormField[],
  },

  footer: {
    description:
      "Qualifizierte Photovoltaik-Leads für Installationsbetriebe in Österreich.",
    columns: [
      {
        title: "Navigation",
        links: [
          { label: "So funktioniert's", href: "#how-it-works" },
          { label: "Leadqualität", href: "#lead-quality" },
          { label: "Pilotprogramm", href: "#pilot" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        title: "Kontakt",
        links: [
          { label: "partner@pv-leads.at", href: "mailto:partner@pv-leads.at" },
          { label: "+43 (0) XXX XXXXXXX", href: "tel:+43" },
        ],
      },
      {
        title: "Rechtliches",
        links: [
          { label: "Impressum", href: "/impressum" },
          { label: "Datenschutz", href: "/datenschutz" },
          { label: "AGB", href: "/agb" },
        ],
      },
    ] as FooterColumn[],
    copyright: "© 2026 PV-Leads.at – Alle Rechte vorbehalten.",
  },

  stickyCta: {
    text: "Kostenlose Test-Leads sichern",
    href: "#partner-form",
  },
}
