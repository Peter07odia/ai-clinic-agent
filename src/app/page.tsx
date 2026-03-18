import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { HeroSection } from "@/components/home/hero-section"
import { WaitTimeBar } from "@/components/home/wait-time-bar"
import { ServicesGrid } from "@/components/home/services-grid"
import { CtaBanner } from "@/components/home/cta-banner"
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel"
import { LocationsOverview } from "@/components/home/locations-overview"
import { HealthResourcesPreview } from "@/components/home/health-resources-preview"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />

        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WaitTimeBar />
        </section>

        <ServicesGrid />
        <CtaBanner />
        <TestimonialsCarousel />
        <LocationsOverview />
        <HealthResourcesPreview />
      </main>
      <SiteFooter />
    </>
  )
}
