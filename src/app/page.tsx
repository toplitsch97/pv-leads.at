import { HeroSection } from "@/components/sections/HeroSection"
import { TrustBar } from "@/components/sections/TrustBar"
import { RegionalMap } from "@/components/sections/RegionalMap"
import { ProblemSection } from "@/components/sections/ProblemSection"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { LeadQuality } from "@/components/sections/LeadQuality"
import { PilotProgram } from "@/components/sections/PilotProgram"
import { FaqSection } from "@/components/sections/FaqSection"
import { PartnerForm } from "@/components/sections/PartnerForm"
import { Footer } from "@/components/sections/Footer"
import { StickyCTA } from "@/components/shared/StickyCTA"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <RegionalMap />
      <ProblemSection />
      <HowItWorks />
      <LeadQuality />
      <PilotProgram />
      <FaqSection />
      <PartnerForm />
      <Footer />
      <StickyCTA />
    </main>
  )
}
