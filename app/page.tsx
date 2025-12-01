import Header from "@/components/header"
import Hero from "@/components/hero"
import WhatIs from "@/components/what-is"
import Benefits from "@/components/benefits"
import HowWorks from "@/components/how-works"
import SectionCreators from "@/components/section-creators"
import SectionCompanies from "@/components/section-companies"
import Campaigns from "@/components/campaigns"
import Pricing from "@/components/pricing"
import Testimonials from "@/components/testimonials"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <WhatIs />
      <Benefits />
      <HowWorks />
      <SectionCreators />
      <SectionCompanies />
      <Campaigns />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
