import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '#/components/sections/Navbar'
import { Hero } from '#/components/sections/Hero'
import { NavigateFinances } from '#/components/sections/NavigateFinances'
import { DashboardShowcase } from '#/components/sections/DashboardShowcase'
import { SpendingFeatures } from '#/components/sections/SpendingFeatures'
import { WealthSection } from '#/components/sections/WealthSection'
import { Pricing } from '#/components/sections/Pricing'
import { Testimonials } from '#/components/sections/Testimonials'
import { PeaceOfMind } from '#/components/sections/PeaceOfMind'
import { Footer } from '#/components/sections/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="bg-[#04070d]">
      <Navbar />
      <Hero />
      <NavigateFinances />
      <DashboardShowcase />
      <SpendingFeatures />
      <WealthSection />
      <Pricing />
      <Testimonials />
      <PeaceOfMind />
      <Footer />
    </div>
  )
}
