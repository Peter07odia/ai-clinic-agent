import Link from "next/link"
import {
  LOCATIONS,
  isLocationOpen,
  getTodayHours,
  formatTime,
} from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react"

export function LocationsOverview() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="locations-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Find Us Near You"
          subtitle="3 locations across Durham Region"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {LOCATIONS.map((location) => {
            const isOpen = isLocationOpen(location)
            const todayHours = getTodayHours(location)

            return (
              <Card key={location.id} className="h-full">
                <CardContent className="flex h-full flex-col gap-4">
                  {/* Header with open/closed status */}
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold">
                      {location.shortName}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isOpen ? "text-green-600" : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full ${
                          isOpen ? "bg-green-500" : "bg-muted-foreground"
                        }`}
                        aria-hidden="true"
                      />
                      {isOpen ? "Open Now" : "Closed"}
                    </span>
                  </div>

                  {/* Location details */}
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {location.address}, {location.city},{" "}
                        {location.province} {location.postalCode}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="size-4 shrink-0" aria-hidden="true" />
                      <a
                        href={`tel:${location.phone}`}
                        className="hover:text-primary transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-4 shrink-0" aria-hidden="true" />
                      <span>
                        {todayHours && !todayHours.isClosed
                          ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                          : "Closed Today"}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="mt-auto flex gap-2 pt-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <a
                        href={location.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink
                          className="size-3.5"
                          aria-hidden="true"
                          data-icon="inline-start"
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
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
