import { Phone, MapPin } from "lucide-react"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { BookingFlow } from "@/components/booking/booking-flow"
import { Button } from "@/components/ui/button"
import { getActiveLocations } from "@/lib/booking/queries"
import { BOOKING_ENABLED, LOCATIONS } from "@/lib/constants"
import type { BookingLocation } from "@/components/booking/types"

export const metadata = {
  title: BOOKING_ENABLED ? "Book an appointment" : "Call to book an appointment",
  description: BOOKING_ENABLED
    ? "Request an appointment at a Valley View Medical Centre clinic in Peterborough. Choose a clinic, visit type, and time — staff confirm your booking."
    : "Call your Valley View Medical Centre clinic in Peterborough to book an appointment.",
}

// Only the two Peterborough booking clinics participate in online booking.
const BOOKING_SLUGS = ["lansdowne-mall", "peterborough-pharmacy"]

// Online booking is paused. This view replaces the booking flow with the
// clinic phone numbers. The booking flow below is left intact — flip
// BOOKING_ENABLED in constants.ts back to true to restore it.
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

export default async function BookPage() {
  let bookingFlow: React.ReactNode = null

  if (BOOKING_ENABLED) {
    const all = await getActiveLocations()
    const locations: BookingLocation[] = all
      .filter((l) => BOOKING_SLUGS.includes(l.slug))
      .map((l) => ({
        id: l.id,
        slug: l.slug,
        name: l.name,
        address: l.address,
        city: l.city,
        province: l.province,
        phone: l.phone,
      }))

    bookingFlow = (
      <>
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
            Online Booking
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">
            Request your appointment
          </h1>
          <p className="mt-4 text-muted-foreground">
            Pick a clinic, choose a time, and submit your details. Our staff
            review and confirm every request — this is a PHIPA-aligned process,
            and your health card is stored encrypted.
          </p>
        </div>

        <div className="rounded-[28px] border border-primary/12 bg-white/80 p-5 shadow-[0_26px_70px_-48px_rgba(28,46,74,0.48)] ring-1 ring-black/5 sm:p-8">
          <BookingFlow locations={locations} />
        </div>
      </>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1 bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_52%,#F6FAF9_100%)]">
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {BOOKING_ENABLED ? bookingFlow : <CallToBook />}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
