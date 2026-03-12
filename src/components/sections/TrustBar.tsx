import { siteContent } from "@/data/content"

const { items } = siteContent.trustBar

export function TrustBar() {
  return (
    <section id="trust" className="border-y border-neutral-200 bg-white py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-secondary-900">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-secondary-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
