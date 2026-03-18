import type { Metadata } from "next"
import { MapPin, Phone } from "lucide-react"

import { LOCATIONS } from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Valley View Medical Centre. Reach our clinics in Whitby, Oshawa, and Courtice by phone or send us a message online. We are here to help with your healthcare needs.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Have a question or need to reach one of our clinics? Send us a message or call any of our three Durham Region locations directly."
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
                      {location.shortName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <address className="not-italic">
                        {location.address}
                        <br />
                        {location.city}, {location.province}{" "}
                        {location.postalCode}
                      </address>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${location.phone.replace(/-/g, "")}`}
                        className="transition-colors hover:text-primary"
                      >
                        {location.phone}
                      </a>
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
