import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Datenschutzerklärung – PV-Leads.at",
  description:
    "Datenschutzerklärung von PV-Leads.at – Informationen zur Verarbeitung Ihrer personenbezogenen Daten.",
}

export default function DatenschutzPage() {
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
          <h1 className="mt-4 text-3xl font-bold text-white">
            Datenschutzerklärung
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prose prose-neutral max-w-none space-y-10 text-secondary-800">
          <p className="text-sm leading-relaxed">
            Stand: März 2026
          </p>

          {/* 1. Verantwortlicher */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              1. Verantwortlicher
            </h2>
            <div className="mt-4 space-y-1">
              <p className="font-semibold">Gregor Toplitsch</p>
              <p>Bauern 65g</p>
              <p>[PLZ] [Ort], Österreich</p>
              <p>
                E-Mail:{" "}
                <span className="text-primary-700">[E-MAIL EINTRAGEN]</span>
              </p>
              <p>
                Telefon:{" "}
                <span className="text-primary-700">[TELEFON EINTRAGEN]</span>
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Der Verantwortliche im Sinne der Datenschutz-Grundverordnung
              (DSGVO) und anderer nationaler Datenschutzgesetze sowie sonstiger
              datenschutzrechtlicher Bestimmungen ist die oben genannte Person.
            </p>
          </section>

          {/* 2. Überblick */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              2. Überblick der Verarbeitungen
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Die nachfolgende Übersicht fasst die Arten der verarbeiteten Daten
              und die Zwecke ihrer Verarbeitung zusammen und verweist auf die
              betroffenen Personen.
            </p>
            <div className="mt-4">
              <h3 className="font-medium text-secondary-900">
                Arten der verarbeiteten Daten
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                <li>Bestandsdaten (z.B. Firmenname, Ansprechpartner)</li>
                <li>Kontaktdaten (z.B. E-Mail, Telefonnummer)</li>
                <li>Inhaltsdaten (z.B. Angaben im Partnerformular, Region)</li>
                <li>
                  Nutzungsdaten (z.B. besuchte Seiten, Zugriffszeiten)
                </li>
                <li>
                  Meta-/Kommunikationsdaten (z.B. IP-Adresse, Browsertyp)
                </li>
              </ul>
            </div>
            <div className="mt-4">
              <h3 className="font-medium text-secondary-900">
                Kategorien betroffener Personen
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                <li>Geschäftspartner und Interessenten (B2B)</li>
                <li>Nutzer der Website</li>
              </ul>
            </div>
          </section>

          {/* 3. Rechtsgrundlagen */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              3. Maßgebliche Rechtsgrundlagen
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Nachfolgend erhalten Sie eine Übersicht der Rechtsgrundlagen der
              DSGVO, auf deren Basis wir personenbezogene Daten verarbeiten:
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="font-medium">
                  Vertragserfüllung und vorvertragliche Anfragen (Art. 6 Abs. 1
                  lit. b DSGVO):
                </span>{" "}
                Die Verarbeitung ist für die Erfüllung eines Vertrags, dessen
                Vertragspartei die betroffene Person ist, oder zur Durchführung
                vorvertraglicher Maßnahmen erforderlich, die auf Anfrage der
                betroffenen Person erfolgen.
              </li>
              <li>
                <span className="font-medium">
                  Berechtigte Interessen (Art. 6 Abs. 1 lit. f DSGVO):
                </span>{" "}
                Die Verarbeitung ist zur Wahrung der berechtigten Interessen des
                Verantwortlichen oder eines Dritten erforderlich, sofern nicht
                die Interessen oder Grundrechte der betroffenen Person
                überwiegen.
              </li>
              <li>
                <span className="font-medium">
                  Einwilligung (Art. 6 Abs. 1 lit. a DSGVO):
                </span>{" "}
                Die betroffene Person hat ihre Einwilligung in die Verarbeitung
                der sie betreffenden personenbezogenen Daten für einen oder
                mehrere bestimmte Zwecke gegeben.
              </li>
            </ul>
          </section>

          {/* 4. Partnerformular */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              4. Partnerregistrierung (Kontaktformular)
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Wenn Sie sich über unser Partnerformular als Pilotpartner
              registrieren, verarbeiten wir folgende Daten:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              <li>Firmenname</li>
              <li>Name des Ansprechpartners</li>
              <li>E-Mail-Adresse</li>
              <li>Telefonnummer</li>
              <li>Region / Einzugsgebiet</li>
              <li>Anzahl der gewünschten Leads pro Monat</li>
            </ul>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="font-medium">Zweck:</span> Bearbeitung Ihrer
                Partneranfrage, Kontaktaufnahme und Durchführung des
                Pilotprogramms.
              </p>
              <p>
                <span className="font-medium">Rechtsgrundlage:</span> Art. 6
                Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen).
              </p>
              <p>
                <span className="font-medium">Speicherdauer:</span> Ihre Daten
                werden für die Dauer der Geschäftsbeziehung gespeichert und
                nach Beendigung gemäß den gesetzlichen Aufbewahrungsfristen
                (insbesondere 7 Jahre gemäß § 132 BAO) aufbewahrt und
                anschließend gelöscht.
              </p>
              <p>
                <span className="font-medium">Erforderlichkeit:</span> Ohne
                Angabe der erforderlichen Daten können wir Ihre
                Partnerregistrierung nicht bearbeiten.
              </p>
            </div>
          </section>

          {/* 5. Website-Hosting */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              5. Hosting und Bereitstellung der Website
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Diese Website wird bei{" "}
              <span className="font-medium">Vercel Inc.</span> gehostet.
            </p>
            <div className="mt-4 space-y-1 rounded-lg bg-secondary-50 p-4 text-sm">
              <p className="font-medium">Vercel Inc.</p>
              <p>440 N Barranca Ave #4133</p>
              <p>Covina, CA 91723, USA</p>
              <p>
                Website:{" "}
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  vercel.com
                </a>
              </p>
              <p>
                Datenschutz:{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  vercel.com/legal/privacy-policy
                </a>
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Beim Besuch unserer Website werden automatisch folgende Daten
              durch den Hosting-Provider erfasst (sogenannte Server-Logfiles):
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              <li>IP-Adresse des zugreifenden Geräts</li>
              <li>Datum und Uhrzeit der Anfrage</li>
              <li>Aufgerufene Seite / URL</li>
              <li>Browsertyp und -version</li>
              <li>Betriebssystem</li>
              <li>Referrer-URL (zuvor besuchte Seite)</li>
            </ul>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="font-medium">Zweck:</span> Technisch
                fehlerfreie Bereitstellung und Optimierung der Website,
                Sicherstellung der Systemsicherheit.
              </p>
              <p>
                <span className="font-medium">Rechtsgrundlage:</span> Art. 6
                Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren
                und effizienten Bereitstellung).
              </p>
              <p>
                <span className="font-medium">Speicherdauer:</span> Die
                Server-Logfiles werden maximal 30 Tage gespeichert und danach
                automatisch gelöscht.
              </p>
            </div>

            {/* Drittland-Übermittlung */}
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <h3 className="font-medium text-secondary-900">
                Übermittlung in Drittländer (USA)
              </h3>
              <p className="mt-2 text-sm leading-relaxed">
                Vercel hat seinen Sitz in den USA. Die Übermittlung
                personenbezogener Daten in die USA erfolgt auf Grundlage des
                EU-U.S. Data Privacy Framework (DPF), dem Vercel beigetreten
                ist. Darüber hinaus hat Vercel Standardvertragsklauseln (SCCs)
                der Europäischen Kommission implementiert. Weitere Informationen
                finden Sie in der{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  Datenschutzerklärung von Vercel
                </a>
                .
              </p>
            </div>
          </section>

          {/* 6. E-Mail-Kommunikation */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              6. E-Mail-Kommunikation
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Wenn Sie uns per E-Mail kontaktieren, werden Ihre Angaben (Name,
              E-Mail-Adresse, Inhalt der Nachricht) zum Zwecke der Bearbeitung
              der Anfrage und für den Fall von Anschlussfragen gespeichert.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <span className="font-medium">Rechtsgrundlage:</span> Art. 6
                Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6
                Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Bearbeitung
                von Anfragen).
              </p>
              <p>
                <span className="font-medium">Speicherdauer:</span> Ihre Daten
                werden gelöscht, sobald der Zweck der Speicherung entfällt, es
                sei denn, gesetzliche Aufbewahrungspflichten stehen dem
                entgegen.
              </p>
            </div>
          </section>

          {/* 7. Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              7. Cookies
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Diese Website verwendet ausschließlich{" "}
              <span className="font-medium">technisch notwendige Cookies</span>
              , die für den Betrieb der Website erforderlich sind. Es werden
              keine Analyse-, Tracking- oder Marketing-Cookies eingesetzt.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Technisch notwendige Cookies werden auf Grundlage von Art. 6
              Abs. 1 lit. f DSGVO in Verbindung mit § 165 TKG 2021 gesetzt. Ein
              Cookie-Banner ist daher nicht erforderlich.
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Sie können Ihren Browser so einstellen, dass Sie über das Setzen
              von Cookies informiert werden und Cookies nur im Einzelfall
              erlauben oder generell ausschließen. Bei der Deaktivierung von
              Cookies kann die Funktionalität dieser Website eingeschränkt sein.
            </p>
          </section>

          {/* 8. Kein Analytics */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              8. Webanalyse
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Wir setzen derzeit <span className="font-medium">keine</span>{" "}
              Webanalyse-Tools (wie Google Analytics, Matomo o.Ä.) ein. Es
              findet kein Tracking Ihres Nutzungsverhaltens statt.
            </p>
          </section>

          {/* 9. Datengeheimnis */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              9. Datengeheimnis (§ 6 DSG)
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Personen, die im Rahmen ihrer beruflichen Tätigkeit Zugang zu
              personenbezogenen Daten haben, sind gemäß § 6 des
              österreichischen Datenschutzgesetzes (DSG) zum Datengeheimnis
              verpflichtet. Personenbezogene Daten dürfen nur auf Basis einer
              rechtmäßigen Grundlage verarbeitet und nicht unbefugt an Dritte
              übermittelt werden.
            </p>
          </section>

          {/* 10. Ihre Rechte */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              10. Ihre Rechte als betroffene Person
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Ihnen stehen gemäß DSGVO folgende Rechte zu:
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <span className="font-medium">Auskunftsrecht (Art. 15):</span>{" "}
                Sie haben das Recht, eine Bestätigung darüber zu verlangen, ob
                personenbezogene Daten verarbeitet werden, und Auskunft über
                diese Daten zu erhalten.
              </li>
              <li>
                <span className="font-medium">
                  Recht auf Berichtigung (Art. 16):
                </span>{" "}
                Sie haben das Recht, die Berichtigung unrichtiger oder die
                Vervollständigung unvollständiger Daten zu verlangen.
              </li>
              <li>
                <span className="font-medium">
                  Recht auf Löschung (Art. 17):
                </span>{" "}
                Sie haben das Recht, die Löschung Ihrer personenbezogenen Daten
                zu verlangen, sofern keine gesetzliche Aufbewahrungspflicht
                besteht.
              </li>
              <li>
                <span className="font-medium">
                  Recht auf Einschränkung (Art. 18):
                </span>{" "}
                Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer
                Daten zu verlangen.
              </li>
              <li>
                <span className="font-medium">
                  Recht auf Datenübertragbarkeit (Art. 20):
                </span>{" "}
                Sie haben das Recht, die Sie betreffenden Daten in einem
                strukturierten, gängigen und maschinenlesbaren Format zu
                erhalten.
              </li>
              <li>
                <span className="font-medium">
                  Widerspruchsrecht (Art. 21):
                </span>{" "}
                Sie haben das Recht, jederzeit gegen die Verarbeitung Ihrer
                Daten Widerspruch einzulegen, wenn die Verarbeitung auf Art. 6
                Abs. 1 lit. f DSGVO basiert.
              </li>
              <li>
                <span className="font-medium">
                  Widerruf der Einwilligung (Art. 7 Abs. 3):
                </span>{" "}
                Sofern die Verarbeitung auf Ihrer Einwilligung beruht, können
                Sie diese jederzeit widerrufen. Die Rechtmäßigkeit der
                aufgrund der Einwilligung bis zum Widerruf erfolgten
                Verarbeitung wird davon nicht berührt.
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed">
              Zur Ausübung Ihrer Rechte können Sie uns jederzeit unter den oben
              angegebenen Kontaktdaten erreichen.
            </p>
          </section>

          {/* 11. Beschwerderecht */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              11. Beschwerderecht bei der Aufsichtsbehörde
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer
              personenbezogenen Daten gegen die DSGVO verstößt, haben Sie das
              Recht, Beschwerde bei der zuständigen Aufsichtsbehörde
              einzulegen:
            </p>
            <div className="mt-4 space-y-1 rounded-lg bg-secondary-50 p-4 text-sm">
              <p className="font-medium">
                Österreichische Datenschutzbehörde (DSB)
              </p>
              <p>Barichgasse 40-42</p>
              <p>1030 Wien, Österreich</p>
              <p>Telefon: +43 1 52 152-0</p>
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:dsb@dsb.gv.at"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  dsb@dsb.gv.at
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://www.dsb.gv.at"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-800"
                >
                  www.dsb.gv.at
                </a>
              </p>
            </div>
          </section>

          {/* 12. Änderungen */}
          <section>
            <h2 className="text-xl font-semibold text-secondary-950">
              12. Änderung dieser Datenschutzerklärung
            </h2>
            <p className="mt-4 text-sm leading-relaxed">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder
              um Änderungen unserer Leistungen umzusetzen. Für Ihren erneuten
              Besuch gilt dann die neue Datenschutzerklärung.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
