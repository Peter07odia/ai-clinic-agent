import type { Metadata } from "next"
import { FileText, Mail, MapPin, Phone, Pill } from "lucide-react"
import Link from "next/link"

import { formatLocationAddress, LOCATIONS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Valleyview Medical Centre in Peterborough. Reach the Lansdowne Mall or Peterborough Pharmacy clinic by phone or email.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Have a question or need to reach one of our Peterborough clinics? Send us a message or contact Lansdowne Mall or Peterborough Pharmacy directly."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
          {/* Left column: form */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Right column: locations */}
          <aside aria-label="Clinic contact information">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight">
              Our Clinics
            </h2>
            <div className="space-y-4">
              {LOCATIONS.map((location) => (
                <Card key={location.id}>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">
                      {location.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <address className="not-italic">
                        {formatLocationAddress(location)}
                      </address>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="size-4 shrink-0" aria-hidden="true" />
                      {location.phone ? (
                        <a
                          href={`tel:${location.phone.replace(/-/g, "")}`}
                          className="transition-colors hover:text-primary"
                        >
                          {location.phone}
                        </a>
                      ) : (
                        <span>Coming soon</span>
                      )}
                    </div>
                    {location.email ? (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="size-4 shrink-0" aria-hidden="true" />
                        <a
                          href={`mailto:${location.email}`}
                          className="transition-colors hover:text-primary"
                        >
                          {location.email}
                        </a>
                      </div>
                    ) : null}
                    {location.fax ? (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="size-4 shrink-0" aria-hidden="true" />
                        <span>Fax: {location.fax}</span>
                      </div>
                    ) : null}
                    {location.pharmacyName ? (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Pill className="size-4 shrink-0" aria-hidden="true" />
                        <Link
                          href={`/locations/${location.slug}#pharmacy`}
                          className="transition-colors hover:text-primary"
                        >
                          {location.pharmacyName}
                        </Link>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Button asChild size="sm">
                        <Link href={`/locations/${location.slug}`}>View Location</Link>
                      </Button>
                      {location.bookingUrl ? (
                        <Button asChild size="sm" variant="outline">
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
                        <Button asChild size="sm" variant="outline">
                          <a href={`tel:${location.phone.replace(/-/g, "")}`}>
                            Call Clinic
                          </a>
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" disabled>
                          Booking Opens Soon
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
