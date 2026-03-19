import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SERVICES } from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { ServiceCard } from "@/components/services/service-card"
import { Button } from "@/components/ui/button"

export function ServicesGrid() {
  const displayedServices = SERVICES.slice(0, 6)

  return (
    <section
      className="bg-muted/50 py-16 md:py-24"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          id="services-heading"
          title="Our Services"
          subtitle="Comprehensive care for the whole family — from walk-in visits to specialized diagnostics"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" size="lg" className="group gap-2">
            <Link href="/services">
              View All Services
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
