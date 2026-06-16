import type { Metadata } from "next"

import { SERVICES } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { ServiceCard } from "@/components/services/service-card"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive medical services including walk-in care, family practice, vaccinations, physicals, pediatrics, lab work, and minor procedures in Peterborough, Ontario.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        description="From walk-in visits to ongoing family care, Valleyview Medical Centre provides comprehensive healthcare services across two Peterborough clinics. All medically necessary services are covered by OHIP."
        imageSrc="/images/sections/services-hero-illustration.png"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </>
  )
}
