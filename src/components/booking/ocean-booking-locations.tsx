import {
  CalendarCheck,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  formatLocationAddress,
  formatTime,
  getTodayHours,
  hasPublishedHours,
  LOCATIONS,
} from "@/lib/constants"

const BOOKING_SLUGS = ["peterborough-pharmacy", "lansdowne-mall"]

export function OceanBookingLocations() {
  const bookingLocations = LOCATIONS.filter((location) =>
    BOOKING_SLUGS.includes(location.slug)
  ).sort(
    (a, b) => BOOKING_SLUGS.indexOf(a.slug) - BOOKING_SLUGS.indexOf(b.slug)
  )

  return (
    <>
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
          Official Online Booking
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-secondary sm:text-5xl">
          Choose your clinic location
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Select the clinic you want to visit and continue to its official
          Ocean online booking page.
        </p>
      </div>

      <div className="mt-10 rounded-[28px] border border-primary/12 bg-white/80 p-5 shadow-[0_26px_70px_-48px_rgba(28,46,74,0.48)] ring-1 ring-black/5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CalendarCheck className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Select a clinic
              </h2>
              <p className="text-sm text-muted-foreground">
                Ocean booking opens in a new tab.
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm text-muted-foreground sm:text-right">
            Online booking is available only to patients registered at the
            selected clinic. Please choose the correct location.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {bookingLocations.map((location) => {
            const todayHours = getTodayHours(location)
            const hoursPublished = hasPublishedHours(location)

            return (
              <article
                key={location.id}
                className="flex min-h-[22rem] flex-col rounded-[24px] border border-border/70 bg-card p-5 shadow-sm ring-1 ring-black/5"
              >
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-secondary">
                    {location.shortName}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {location.city}, {location.province}
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{formatLocationAddress(location)}</span>
                  </p>

                  {location.phone ? (
                    <p className="flex items-center gap-2.5">
                      <Phone
                        className="size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{location.phone}</span>
                    </p>
                  ) : null}

                  <p className="flex items-center gap-2.5">
                    <Clock
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      {!hoursPublished
                        ? "Call clinic for hours"
                        : todayHours && !todayHours.isClosed
                          ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                          : "Check Ocean for appointment availability"}
                    </span>
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  {location.bookingUrl ? (
                    <Button asChild size="lg" className="w-full">
                      <a
                        href={location.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book at ${location.shortName} through Ocean (opens in a new tab)`}
                      >
                        Book at {location.shortName}
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button asChild size="lg" className="w-full">
                      <a
                        href={`tel:${location.phone?.replace(/-/g, "") ?? ""}`}
                      >
                        Call Clinic
                      </a>
                    </Button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}
