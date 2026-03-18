import type { Metadata } from "next"

import { LOCATIONS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { LocationCard } from "@/components/locations/location-card"

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Visit Valley View Medical Centre at 3 convenient locations across Durham Region: Whitby, Oshawa, and Courtice. Walk-ins welcome, OHIP accepted, same-day appointments available.",
}

export default function LocationsPage() {
  return (
    <>
      <PageHero
        title="Our Locations"
        description="Valley View Medical Centre serves Durham Region from three convenient locations in Whitby, Oshawa, and Courtice. Walk-ins are welcome at all clinics during operating hours."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </section>
    </>
  )
}
