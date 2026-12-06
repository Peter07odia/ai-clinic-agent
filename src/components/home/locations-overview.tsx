"use client"

import {
  LOCATIONS,
  formatLocationAddress,
  isLocationOpen,
  getTodayHours,
  formatTime,
  getGoogleMapsDirectionsUrl,
  hasPublishedHours,
} from "@/lib/constants"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ExternalLink,
  Map,
  Sparkles,
  CheckCircle2,
} from "lucide-react"

export function LocationsOverview() {
  const { preferredLocation, hasHydrated, setPreferredLocation } =
    usePreferredLocation()

  return (
    <section
      id="locations"
      className="scroll-mt-24 py-16 md:py-24"
      aria-labelledby="locations-heading"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Choose Your Peterborough Clinic"
          subtitle="Two Valleyview Medical Centre locations serving Peterborough patients with shared management and local contact details."
        />

        {/* Location cards grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {LOCATIONS.map((location) => {
            const isOpen = isLocationOpen(location)
            const todayHours = getTodayHours(location)
            const isComingSoon = location.isComingSoon
            const hoursPublished = hasPublishedHours(location)
            const directionsUrl = getGoogleMapsDirectionsUrl(location)
            const isPreferred =
              hasHydrated && preferredLocation?.slug === location.slug

            return (
              <div
                key={location.id}
                className={cn(
                  "group h-full overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-lg",
                  isPreferred &&
                    "ring-2 ring-primary shadow-lg"
                )}
              >
                {/* Colored status header bar */}
                <div
                  className={cn(
                    "flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white",
                    isComingSoon
                      ? "bg-accent-warm"
                      : hoursPublished && isOpen
                        ? "bg-success"
                        : "bg-primary"
                  )}
                >
                  {isComingSoon ? (
                    <Sparkles className="size-4" aria-hidden="true" />
                  ) : (
                    <span
                      className="size-2 rounded-full bg-white/80"
                      aria-hidden="true"
                    />
                  )}
                  {isComingSoon
                    ? "Coming Soon"
                    : hoursPublished && isOpen
                      ? "Open Now"
                      : "Contact Clinic"}
                </div>

                {/* Card body */}
                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {location.name}
                    </h3>
                    {isPreferred ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                        <CheckCircle2 className="size-3.5" aria-hidden="true" />
                        Selected
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        {formatLocationAddress(location)}
                      </span>
                    </div>

                    {/* Phone */}
                    {location.phone ? (
                      <div className="flex items-center gap-3">
                        <Phone
                          className="size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <a
                          href={`tel:${location.phone.replace(/-/g, "")}`}
                          className="font-medium text-foreground transition-colors hover:text-primary"
                        >
                          {location.phone}
                        </a>
                      </div>
                    ) : null}

                    {/* Today's hours */}
                    <div className="flex items-center gap-3">
                      <Clock
                        className="size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-foreground">
                        {isComingSoon
                          ? "Hours coming soon"
                          : !hoursPublished
                          ? "Call clinic for hours"
                          : todayHours && !todayHours.isClosed
                          ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                          : "Closed Today"}
                      </span>
                    </div>
                    {isComingSoon && location.comingSoonMessage ? (
                      <p className="rounded-lg bg-primary/5 px-3 py-2 text-xs leading-relaxed text-foreground">
                        {location.comingSoonMessage}
                      </p>
                    ) : null}
                  </div>

                  {/* Select-as-preferred action */}
                  {!isComingSoon ? (
                    <Button
                      type="button"
                      variant={isPreferred ? "default" : "secondary"}
                      size="sm"
                      className="mt-auto w-full"
                      aria-pressed={isPreferred}
                      onClick={() => setPreferredLocation(location.slug)}
                    >
                      {isPreferred ? (
                        <>
                          <CheckCircle2 className="size-4" aria-hidden="true" />
                          Your clinic
                        </>
                      ) : (
                        <>
                          <MapPin className="size-4" aria-hidden="true" />
                          Set as my clinic
                        </>
                      )}
                    </Button>
                  ) : null}

                  {/* Action buttons */}
                  <div className="flex gap-3 pt-2">
                    {isComingSoon ? (
                      <Button disabled size="sm" className="w-full">
                        Booking Opens Soon
                      </Button>
                    ) : (
                      <>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="flex-1"
                        >
                          <a
                            href={directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Navigation
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            Get Directions
                          </a>
                        </Button>
                        {location.bookingUrl ? (
                          <Button asChild size="sm" className="flex-1">
                            <a
                              href={location.bookingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Book at ${location.shortName} through Ocean (opens in a new tab)`}
                            >
                              Book Here
                            </a>
                          </Button>
                        ) : location.phone ? (
                          <Button asChild size="sm" className="flex-1">
                            <a href={`tel:${location.phone.replace(/-/g, "")}`}>
                              Call Clinic
                            </a>
                          </Button>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>

                {/* Hover gradient bottom accent */}
                <div
                  className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent-warm opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
            )
          })}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl ring-1 ring-foreground/5">
          <div className="relative px-6 py-12 md:px-10 md:py-14">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/sections/locations-network-illustration.svg')",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-secondary/78 via-secondary/55 to-secondary/24"
              aria-hidden="true"
            />
            <div className="relative flex max-w-lg flex-col gap-4 text-left text-primary-foreground">
              <div
                className="flex size-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm"
                aria-hidden="true"
              >
                <Map className="size-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">
                  Two Peterborough clinics, one coordinated team
                </h3>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  Lansdowne Mall and Peterborough Pharmacy each have their own
                  contact details, while management and administrative support
                  remain coordinated across both locations.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {LOCATIONS.map((location) => (
                  <Button
                    key={location.id}
                    asChild
                    variant="secondary"
                    size="lg"
                    className="h-auto min-h-12 justify-start rounded-2xl px-5 text-left text-sm sm:text-base"
                  >
                    <a
                      href={getGoogleMapsDirectionsUrl(location)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      Directions to {location.shortName}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
