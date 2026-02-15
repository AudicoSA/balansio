import Navbar from '@/components/ui/navbar'
import HeroSection from '@/components/sections/hero-section'
import FeaturesSection from '@/components/sections/features-section'
import StatsBannerSection from '@/components/sections/stats-banner-section'
import HowItWorksSection from '@/components/sections/how-it-works-section'
import TrustSection from '@/components/sections/trust-section'
import TestimonialsSection from '@/components/sections/testimonials-section'
import PricingSection from '@/components/sections/pricing-section'
import ContactSection from '@/components/sections/contact-section'
import Footer from '@/components/sections/footer'

export const dynamic = 'force-static'
export const dynamicParams = false
export const revalidate = false

export async function generateStaticParams() {
  return []
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <StatsBannerSection />
      <HowItWorksSection />
      <TrustSection />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
