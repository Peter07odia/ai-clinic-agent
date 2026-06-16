import type { Metadata } from "next"
import Image from "next/image"
import { ExternalLink, Map } from "lucide-react"

import { getGoogleMapsDirectionsUrl, LOCATIONS } from "@/lib/constants"
import { LocationCard } from "@/components/locations/location-card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Visit Valleyview Medical Centre in Peterborough at Lansdowne Mall or Peterborough Pharmacy. Find addresses, phone numbers, emails, and directions for both clinics.",
}

export default function LocationsPage() {
  return (
    <>
      <section className="bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_100%)] px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-secondary/8 bg-secondary shadow-[0_28px_80px_-44px_rgba(28,46,74,0.42)]">
            <Image
              src="/images/sections/locations-network-illustration.svg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,46,74,0.84)_0%,rgba(28,46,74,0.76)_28%,rgba(28,46,74,0.42)_54%,rgba(28,46,74,0.14)_76%,rgba(28,46,74,0.08)_100%)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-[40%] hidden w-px bg-white/12 lg:block"
              aria-hidden="true"
            />

            <div className="relative grid min-h-[320px] items-center px-6 py-8 sm:px-8 md:min-h-[380px] md:px-10 lg:grid-cols-[minmax(0,430px)_1fr] lg:px-14 lg:py-12">
              <div className="max-w-md text-white">
                <div className="flex size-18 items-center justify-center rounded-full border border-white/8 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-sm">
                  <Map className="size-8" aria-hidden="true" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-white/58">
                  Two Peterborough clinic locations
                </p>
                <h1 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  Find Us Near You
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
                  Choose the Lansdowne Mall or Peterborough Pharmacy clinic
                  for location-specific contact details, directions, and care
                  information.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {LOCATIONS.map((location) => (
                    <Button
                      key={location.id}
                      asChild
                      size="lg"
                      className="h-auto min-h-12 justify-start rounded-2xl bg-white/12 px-5 text-left text-sm text-white shadow-none backdrop-blur-sm hover:bg-white/18 sm:text-base"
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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {LOCATIONS.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      </section>
    </>
  )
}
