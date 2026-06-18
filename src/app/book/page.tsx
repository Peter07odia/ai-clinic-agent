import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { BookingFlow } from "@/components/booking/booking-flow"
import { getActiveLocations } from "@/lib/booking/queries"
import type { BookingLocation } from "@/components/booking/types"

export const metadata = {
  title: "Book an appointment",
  description:
    "Request an appointment at a Valley View Medical Centre clinic in Peterborough. Choose a clinic, visit type, and time — staff confirm your booking.",
}

// Only the two Peterborough booking clinics participate in online booking.
const BOOKING_SLUGS = ["lansdowne-mall", "peterborough-pharmacy"]

export default async function BookPage() {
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

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1 bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_52%,#F6FAF9_100%)]">
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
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
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
