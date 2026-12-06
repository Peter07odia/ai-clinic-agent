import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  FileText,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Pill,
  Sparkles,
} from "lucide-react"

import {
  formatLocationAddress,
  getGoogleMapsDirectionsUrl,
  hasPublishedHours,
  LOCATIONS,
} from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { HoursTable } from "@/components/locations/hours-table"
import { LocationMap } from "@/components/locations/location-map"
import { PharmacyEmblemCard } from "@/components/pharmacy/pharmacy-emblem-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LocationPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return LOCATIONS.map((location) => ({
    slug: location.slug,
  }))
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params
  const location = LOCATIONS.find((l) => l.slug === slug)

  if (!location) {
    return { title: "Location Not Found" }
  }

  return {
    title: `${location.shortName} Clinic`,
    description: `Valleyview Medical Centre ${location.shortName} in Peterborough, Ontario. Find address, phone, email, and directions for this clinic location.`,
  }
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params
  const location = LOCATIONS.find((l) => l.slug === slug)

  if (!location) {
    notFound()
  }

  const isComingSoon = location.isComingSoon
  const hoursPublished = hasPublishedHours(location)
  const directionsUrl = getGoogleMapsDirectionsUrl(location)

  return (
    <>
      <PageHero
        title={location.name}
        description={
          isComingSoon
            ? "Our Peterborough clinic is coming soon. Opening details will be announced once confirmed."
            : `Walk-in clinic and family practice serving Peterborough and surrounding communities.`
        }
      />

      {location.pharmacyName ? (
        <section
          id="pharmacy"
          className="bg-muted/55 px-4 py-10 sm:px-6 lg:px-8"
          aria-label={`${location.shortName} pharmacy`}
        >
          <PharmacyEmblemCard location={location} />
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left column: details */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isComingSoon && location.comingSoonMessage ? (
                  <div className="flex items-start gap-3 rounded-xl border border-accent-warm/25 bg-accent-warm/10 p-4 text-sm">
                    <Sparkles
                      className="mt-0.5 size-5 shrink-0 text-accent-warm"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed text-foreground">
                      {location.comingSoonMessage}
                    </p>
                  </div>
                ) : null}

                <div className="flex items-start gap-3 text-sm">
                  <MapPin
                    className="mt-0.5 size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    {formatLocationAddress(location)}
                  </address>
                </div>

                {location.phone ? (
                  <div className="flex items-center gap-3 text-sm">
                    <Phone
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${location.phone.replace(/-/g, "")}`}
                      className="transition-colors hover:text-primary"
                    >
                      {location.phone}
                    </a>
                  </div>
                ) : null}

                {location.email ? (
                  <div className="flex items-center gap-3 text-sm">
                    <Mail
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${location.email}`}
                      className="transition-colors hover:text-primary"
                    >
                      {location.email}
                    </a>
                  </div>
                ) : null}

                {location.fax && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <FileText
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>Fax: {location.fax}</span>
                  </div>
                )}

                {location.pharmacyName ? (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Pill
                      className="size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <Link
                      href="#pharmacy"
                      className="transition-colors hover:text-primary"
                    >
                      {location.pharmacyName}
                    </Link>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  {isComingSoon ? (
                    <Button disabled>Booking Opens Soon</Button>
                  ) : (
                    <>
                      <Button variant="outline" asChild>
                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Navigation className="size-4" aria-hidden="true" />
                          Get Directions
                        </a>
                      </Button>
                      <Button asChild>
                        {location.bookingUrl ? (
                          <a
                            href={location.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Book at ${location.shortName} through Ocean (opens in a new tab)`}
                          >
                            Book at This Location
                          </a>
                        ) : (
                          <a href={`tel:${location.phone?.replace(/-/g, "") ?? ""}`}>
                            Call This Location
                          </a>
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Clinic Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                {hoursPublished ? (
                  <HoursTable hours={location.hours} />
                ) : (
                  <p className="text-sm leading-6 text-muted-foreground">
                    Please call this clinic directly for current hours.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right column: map */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {isComingSoon ? "Opening Soon" : "Find Us"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isComingSoon ? (
                  <div className="rounded-xl border border-dashed border-border bg-muted/50 p-6 text-sm leading-relaxed text-muted-foreground">
                    Map and directions will be added once the clinic details are
                    confirmed.
                  </div>
                ) : (
                  <LocationMap location={location} />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
