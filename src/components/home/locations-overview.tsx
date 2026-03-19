"use client"

import Link from "next/link"
import {
  LOCATIONS,
  isLocationOpen,
  getTodayHours,
  formatTime,
} from "@/lib/constants"
import { cn } from "@/lib/utils"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  ExternalLink,
  Map,
} from "lucide-react"

export function LocationsOverview() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="locations-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Find Us Near You"
          subtitle="3 locations across Durham Region"
        />

        {/* Location cards grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LOCATIONS.map((location) => {
            const isOpen = isLocationOpen(location)
            const todayHours = getTodayHours(location)

            return (
              <div
                key={location.id}
                className="group h-full overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-lg"
              >
                {/* Colored status header bar */}
                <div
                  className={cn(
                    "flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white",
                    isOpen ? "bg-success" : "bg-destructive"
                  )}
                >
                  <span
                    className="size-2 rounded-full bg-white/80"
                    aria-hidden="true"
                  />
                  {isOpen ? "Open Now" : "Currently Closed"}
                </div>

                {/* Card body */}
                <div className="flex flex-col gap-4 p-5">
                  <h3 className="text-xl font-semibold text-foreground">
                    {location.shortName}
                  </h3>

                  <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                    {/* Address */}
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        {location.address}, {location.city},{" "}
                        {location.province} {location.postalCode}
                      </span>
                    </div>

                    {/* Phone */}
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

                    {/* Today's hours */}
                    <div className="flex items-center gap-3">
                      <Clock
                        className="size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-foreground">
                        {todayHours && !todayHours.isClosed
                          ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                          : "Closed Today"}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-auto flex gap-3 pt-2">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      <a
                        href={location.googleMapsUrl}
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
                    <Button asChild size="sm" className="flex-1">
                      <Link href={`/book?location=${location.slug}`}>
                        Book Here
                      </Link>
                    </Button>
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

        {/* Map placeholder */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-muted ring-1 ring-foreground/5">
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center md:py-16">
            <div
              className="flex size-16 items-center justify-center rounded-full bg-primary/10"
              aria-hidden="true"
            >
              <Map className="size-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                All 3 Locations in Durham Region
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Whitby, Oshawa, and Courtice -- conveniently located to serve
                you
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://www.google.com/maps/search/Valley+View+Medical+Centre+Durham+Region"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
                View on Google Maps
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
