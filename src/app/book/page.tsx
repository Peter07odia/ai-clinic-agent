"use client"

import { Suspense, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import { Button } from "@/components/ui/button"
import {
  formatLocationAddress,
  formatTime,
  getTodayHours,
  hasPublishedHours,
  LOCATIONS,
} from "@/lib/constants"
import { cn } from "@/lib/utils"

function BookPageContent() {
  const searchParams = useSearchParams()
  const { preferredLocation } = usePreferredLocation()

  const requestedLocation = searchParams.get("location")
  const selectedSlug = requestedLocation ?? preferredLocation?.slug ?? ""

  const sortedLocations = useMemo(() => {
    return [...LOCATIONS].sort((a, b) => {
      if (a.slug === selectedSlug) return -1
      if (b.slug === selectedSlug) return 1
      if (a.isComingSoon && !b.isComingSoon) return 1
      if (!a.isComingSoon && b.isComingSoon) return -1
      return 0
    })
  }, [selectedSlug])

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1 bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_52%,#F6FAF9_100%)]">
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
              Official Online Booking
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-secondary sm:text-5xl">
              Book Now by clinic location
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Choose the clinic you want to visit and you&apos;ll be taken to
              that location&apos;s secure Book Now page.
            </p>
          </div>

          <div className="mt-10 rounded-[28px] border border-primary/12 bg-white/80 p-5 shadow-[0_26px_70px_-48px_rgba(28,46,74,0.48)] ring-1 ring-black/5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CalendarCheck className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    Select a clinic
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Book Now opens in a new tab.
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                If online booking is not available yet, call the clinic
                directly.
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {sortedLocations.map((location) => {
                const isSelected = location.slug === selectedSlug
                const bookingUrl = location.isComingSoon
                  ? undefined
                  : location.bookingUrl
                const todayHours = getTodayHours(location)
                const hoursPublished = hasPublishedHours(location)

                return (
                  <article
                    key={location.id}
                    className={cn(
                      "flex min-h-[22rem] flex-col rounded-[24px] border bg-card p-5 shadow-sm ring-1 ring-black/5 transition-shadow",
                      isSelected
                        ? "border-primary/50 shadow-[0_24px_56px_-42px_rgba(36,138,126,0.7)]"
                        : "border-border/70",
                      location.isComingSoon && "bg-muted/55"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-secondary">
                          {location.shortName}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {location.city}, {location.province}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                      <p className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{formatLocationAddress(location)}</span>
                      </p>

                      {location.phone ? (
                        <p className="flex items-center gap-2.5">
                          <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{location.phone}</span>
                        </p>
                      ) : null}

                      <p className="flex items-center gap-2.5">
                        <Clock className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>
                          {location.isComingSoon
                            ? "Booking coming soon"
                            : !hoursPublished
                              ? "Call clinic for hours"
                            : todayHours && !todayHours.isClosed
                              ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                              : "Check Book Now for availability"}
                        </span>
                      </p>
                    </div>

                    <div className="mt-auto pt-6">
                      {bookingUrl ? (
                        <Button asChild size="lg" className="w-full">
                          <a
                            href={bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Book Now
                            <ExternalLink className="size-4" aria-hidden="true" />
                          </a>
                        </Button>
                      ) : (
                        <Button asChild size="lg" className="w-full">
                          <a href={`tel:${location.phone?.replace(/-/g, "") ?? ""}`}>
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
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export default function BookPage() {
  return (
    <Suspense>
      <BookPageContent />
    </Suspense>
  )
}
