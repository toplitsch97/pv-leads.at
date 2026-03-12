import { siteContent } from "@/data/content"

const { hero } = siteContent

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-secondary-950 via-secondary-900 to-secondary-800 overflow-hidden"
    >
      {/* Solar Cell Grid Pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5,196,164,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(5,196,164,0.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtiler Sonnen-Glow oben rechts */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

      {/* Content Container */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Overline Badge */}
        <span className="inline-flex items-center rounded-full bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 text-sm font-medium text-primary-400">
          {hero.overline}
        </span>

        {/* Headline */}
        <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Qualifizierte PV-Anfragen aus Ihrer Region
          <span className="text-primary-400"> — ohne Streuverluste</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 mx-auto max-w-2xl text-lg md:text-xl text-secondary-300 leading-relaxed">
          {hero.subheadline}
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#partner-form"
            className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5"
          >
            {hero.primaryCta}
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center rounded-xl border-2 border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
          >
            {hero.secondaryCta}
          </a>
        </div>

        {/* Trust Hints */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-secondary-400">
          {hero.trustHints.map((hint) => (
            <span key={hint} className="flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-primary-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {hint}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
