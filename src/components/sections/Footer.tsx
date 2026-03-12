import { siteContent } from "@/data/content"

export function Footer() {
  const { description, columns, copyright } = siteContent.footer

  return (
    <footer className="bg-secondary-950 text-secondary-300 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Spalte 1: Logo & Beschreibung */}
          <div>
            <span className="text-xl font-bold text-white">PV-Leads.at</span>
            <p className="mt-3 text-sm leading-relaxed">{description}</p>
          </div>

          {/* Spalten 2-4: Dynamisch aus content.ts */}
          {columns.map((column, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {column.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-secondary-800 pt-8 text-center text-sm text-secondary-500">
          {copyright}
        </div>
      </div>
    </footer>
  )
}
