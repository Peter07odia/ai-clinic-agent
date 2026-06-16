import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { HeroSection } from "@/components/home/hero-section"
import { LocationsOverview } from "@/components/home/locations-overview"
import { WaitTimeBar } from "@/components/home/wait-time-bar"
import { NewPatientsSection } from "@/components/home/new-patients-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { CtaBanner } from "@/components/home/cta-banner"
import { HealthResourcesPreview } from "@/components/home/health-resources-preview"

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <LocationsOverview />
        <WaitTimeBar />
        <NewPatientsSection />

        <ServicesGrid />
        <CtaBanner />
        <HealthResourcesPreview />
      </main>
      <SiteFooter />
    </>
  )
}
