import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Impressum – PV-Leads.at",
  description: "Impressum und rechtliche Informationen von PV-Leads.at",
}

export default function ImpressumPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-secondary-950 py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/"
            className="text-sm text-secondary-400 transition-colors hover:text-white"
          >
            ← Zurück zur Startseite
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-white">Impressum</h1>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prose prose-neutral max-w-none space-y-8 text-secondary-800">
          {/* Angaben gemäß ECG §5 */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Angaben gemäß § 5 ECG
            </h2>
            <div className="mt-4 space-y-1">
              <p className="font-semibold">Gregor Toplitsch</p>
              <p>Einzelunternehmer (Freies Gewerbe)</p>
              <p>Bauern 65g</p>
              <p>[PLZ] [Ort], Österreich</p>
            </div>
          </section>

          {/* Kontakt */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Kontakt
            </h2>
            <div className="mt-4 space-y-1">
              <p>
                E-Mail:{" "}
                <span className="text-primary-700">[E-MAIL EINTRAGEN]</span>
              </p>
              <p>
                Telefon:{" "}
                <span className="text-primary-700">[TELEFON EINTRAGEN]</span>
              </p>
            </div>
          </section>

          {/* Unternehmensrechtliche Angaben */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Unternehmensrechtliche Angaben
            </h2>
            <div className="mt-4 space-y-1">
              <p>
                <span className="font-medium">Unternehmensgegenstand:</span>{" "}
                Vermittlung von qualifizierten Kundenanfragen
                (Lead-Generierung) im Bereich Photovoltaik
              </p>
              <p>
                <span className="font-medium">UID-Nummer:</span>{" "}
                <span className="text-primary-700">[ATU EINTRAGEN]</span>
              </p>
              <p>
                <span className="font-medium">Gewerbeberechtigung:</span>{" "}
                Freies Gewerbe gemäß § 5 Abs. 2 GewO 1994
              </p>
              <p>
                <span className="font-medium">Gewerbebehörde:</span>{" "}
                <span className="text-primary-700">
                  [Bezirkshauptmannschaft / Magistrat EINTRAGEN]
                </span>
              </p>
            </div>
          </section>

          {/* WKO Mitgliedschaft */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Kammerzugehörigkeit
            </h2>
            <div className="mt-4 space-y-1">
              <p>
                Mitglied der Wirtschaftskammer Österreich (WKO)
              </p>
              <p>
                <span className="font-medium">Fachgruppe:</span>{" "}
                <span className="text-primary-700">
                  [FACHGRUPPE EINTRAGEN]
                </span>
              </p>
              <p>
                <span className="font-medium">Anwendbare Rechtsvorschriften:</span>{" "}
                Gewerbeordnung 1994 –{" "}
                <a
                  href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  abrufbar über RIS
                </a>
              </p>
            </div>
          </section>

          {/* Mediengesetz */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Angaben gemäß § 25 MedienG
            </h2>
            <div className="mt-4 space-y-1">
              <p>
                <span className="font-medium">Medieninhaber:</span>{" "}
                Gregor Toplitsch (Anschrift wie oben)
              </p>
              <p>
                <span className="font-medium">
                  Grundlegende Richtung (Blattlinie):
                </span>{" "}
                Information über Dienstleistungen im Bereich
                Photovoltaik-Lead-Vermittlung für Installateure und
                Fachbetriebe in Österreich.
              </p>
            </div>
          </section>

          {/* Haftungsausschluss */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Haftungsausschluss
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <h3 className="font-medium text-secondary-900">
                  Haftung für Inhalte
                </h3>
                <p className="mt-1 text-sm leading-relaxed">
                  Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt
                  erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
                  der Inhalte übernehmen wir jedoch keine Gewähr. Als
                  Diensteanbieter sind wir gemäß § 16 ECG für eigene
                  Informationen, die wir zur Nutzung bereithalten, nach den
                  allgemeinen Gesetzen verantwortlich.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-secondary-900">
                  Haftung für Links
                </h3>
                <p className="mt-1 text-sm leading-relaxed">
                  Unsere Website enthält Links zu externen Websites Dritter, auf
                  deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
                  verlinkten Seiten ist stets der jeweilige Anbieter oder
                  Betreiber der Seiten verantwortlich. Eine permanente
                  inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete
                  Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-secondary-900">Urheberrecht</h3>
                <p className="mt-1 text-sm leading-relaxed">
                  Die durch den Seitenbetreiber erstellten Inhalte und Werke auf
                  dieser Website unterliegen dem österreichischen Urheberrecht.
                  Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
                  der Verwertung außerhalb der Grenzen des Urheberrechtes
                  bedürfen der schriftlichen Zustimmung des Erstellers.
                </p>
              </div>
            </div>
          </section>

          {/* Streitschlichtung */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              Streitschlichtung
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 underline hover:text-primary-800"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Wir sind nicht verpflichtet und nicht bereit, an einem
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
