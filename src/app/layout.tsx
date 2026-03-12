import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "PV-Leads.at – Qualifizierte Photovoltaik-Leads für Installateure in Österreich",
  description:
    "Erhalten Sie vorqualifizierte PV-Kundenanfragen aus Ihrer Region. Für Installateure, Solarfirmen und Elektrobetriebe in Österreich. Jetzt kostenlos als Pilotpartner starten.",
  keywords: [
    "Photovoltaik Leads",
    "PV Leads Österreich",
    "Solar Kundenanfragen",
    "Installateure",
  ],
  openGraph: {
    title: "PV-Leads.at – Qualifizierte PV-Leads für Installateure",
    description:
      "Vorqualifizierte Kundenanfragen für Photovoltaik-Installateure in Österreich. Regional, vorgeprüft, fair verteilt.",
    url: "https://pv-leads.at",
    siteName: "PV-Leads.at",
    locale: "de_AT",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
