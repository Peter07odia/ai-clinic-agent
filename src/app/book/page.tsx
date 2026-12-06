import { Phone, MapPin } from "lucide-react"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { BookingFlow } from "@/components/booking/booking-flow"
import { OceanBookingLocations } from "@/components/booking/ocean-booking-locations"
import { Button } from "@/components/ui/button"
import { getActiveLocations } from "@/lib/booking/queries"
import { BOOKING_ENABLED, LOCATIONS } from "@/lib/constants"
import type { BookingLocation } from "@/components/booking/types"

const LOCAL_DEMO_BOOKING_ENABLED =
  process.env.NODE_ENV === "development" &&
  process.env.LOCAL_DEMO_BOOKING_ENABLED === "true"

export const metadata = {
  title: BOOKING_ENABLED ? "Book an appointment" : "Call to book an appointment",
  description: LOCAL_DEMO_BOOKING_ENABLED
    ? "Request a demonstration appointment at a Valley View Medical Centre clinic in Peterborough."
    : BOOKING_ENABLED
    ? "Choose a Valley View Medical Centre location in Peterborough and continue to its official Ocean online booking page."
    : "Call your Valley View Medical Centre clinic in Peterborough to book an appointment.",
}

// Only the two Peterborough booking clinics participate in online booking.
const BOOKING_SLUGS = ["lansdowne-mall", "peterborough-pharmacy"]

function CallToBook() {
  const clinics = LOCATIONS.filter(
    (l) => BOOKING_SLUGS.includes(l.slug) && l.phone
  )

  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
        Book by Phone
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
        Call to book your appointment
      </h1>
      <p className="mt-4 text-muted-foreground">
        Online booking is temporarily unavailable. Please call your clinic
        directly and our team will be happy to schedule your visit.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {clinics.map((clinic) => (
          <div
            key={clinic.id}
            className="rounded-2xl border border-primary/12 bg-white/80 p-5 shadow-sm ring-1 ring-black/5"
          >
            <h2 className="text-lg font-semibold text-foreground">
              {clinic.name}
            </h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {clinic.address}, {clinic.city}, {clinic.province}
              </span>
            </p>
            <Button asChild size="lg" className="mt-4 w-full">
              <a href={`tel:${clinic.phone!.replace(/[^0-9]/g, "")}`}>
                <Phone className="size-4" aria-hidden="true" />
                Call {clinic.phone}
              </a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

async function LocalDemoBooking() {
  const all = await getActiveLocations()
  const locations: BookingLocation[] = all
    .filter((location) => BOOKING_SLUGS.includes(location.slug))
    .map((location) => ({
      id: location.id,
      slug: location.slug,
      name: location.name,
      address: location.address,
      city: location.city,
      province: location.province,
      phone: location.phone,
    }))

  return (
    <>
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
          Local Demonstration
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
          Request your appointment
        </h1>
        <p className="mt-4 text-muted-foreground">
          Choose a clinic, visit type and time. This local demonstration uses
          the custom Aiijo booking workflow and does not change the live Ocean
          booking website.
        </p>
      </div>

      <div className="rounded-[28px] border border-primary/12 bg-white/80 p-5 shadow-[0_26px_70px_-48px_rgba(28,46,74,0.48)] ring-1 ring-black/5 sm:p-8">
        <BookingFlow locations={locations} />
      </div>
    </>
  )
}

export default async function BookPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1 bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_52%,#F6FAF9_100%)]">
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {LOCAL_DEMO_BOOKING_ENABLED ? (
            <LocalDemoBooking />
          ) : BOOKING_ENABLED ? (
            <OceanBookingLocations />
          ) : (
            <CallToBook />
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
