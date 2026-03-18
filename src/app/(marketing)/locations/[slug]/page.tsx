import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MapPin, Phone, Navigation } from "lucide-react"

import { LOCATIONS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { HoursTable } from "@/components/locations/hours-table"
import { LocationMap } from "@/components/locations/location-map"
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
    description: `Valley View Medical Centre in ${location.city}, Ontario. Walk-in clinic and family practice at ${location.address}, ${location.city}. Call ${location.phone} to book.`,
  }
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params
  const location = LOCATIONS.find((l) => l.slug === slug)

  if (!location) {
    notFound()
  }

  return (
    <>
      <PageHero
        title={location.name}
        description={`Walk-in clinic and family practice serving ${location.city} and surrounding communities in Durham Region.`}
      />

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
                <div className="flex items-start gap-3 text-sm">
                  <MapPin
                    className="mt-0.5 size-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    {location.address}
                    <br />
                    {location.city}, {location.province} {location.postalCode}
                  </address>
                </div>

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

                {location.fax && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="size-5 shrink-0" aria-hidden="true" />
                    Fax: {location.fax}
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button variant="outline" asChild>
                    <a
                      href={location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Get Directions
                    </a>
                  </Button>
                  <Button asChild>
                    <Link href={`/book?location=${location.slug}`}>
                      Book at This Location
                    </Link>
                  </Button>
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
                <HoursTable hours={location.hours} />
              </CardContent>
            </Card>
          </div>

          {/* Right column: map */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  Find Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LocationMap location={location} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
