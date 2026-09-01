"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, PhoneCall, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LOCATIONS } from "@/lib/constants"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import { Reveal } from "@/components/motion/reveal"

const LOCATION_IMAGE_BLUR =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOCIgaGVpZ2h0PSI4IiB2aWV3Qm94PSIwIDAgOCA4IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNkZWU4ZTQiLz48L3N2Zz4="

export function NewPatientsSection() {
  const { preferredLocation } = usePreferredLocation()
  const activeLocation = preferredLocation ?? LOCATIONS[0]
  const activeLocationImage = "/images/sections/home-care-photo-desktop-v2.png"

  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F6FAF9_0%,#FFFFFF_100%)] py-18 md:py-24"
      aria-labelledby="new-patients-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/8 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-12 top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(36,138,126,0.10)_0%,_rgba(36,138,126,0)_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-14 h-52 w-52 rounded-full bg-[radial-gradient(circle,_rgba(28,46,74,0.08)_0%,_rgba(28,46,74,0)_74%)]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:items-start">
          <Reveal index={0} className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary/70">
              Accepting New Patients in Peterborough
            </p>
            <h2
              id="new-patients-heading"
              className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-secondary sm:text-5xl"
            >
              Looking for a family care physician?
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
              You can easily register as a new patient through our convenient online platform,
              allowing you to complete the process from the comfort of your home.
              Alternatively, you are welcome to visit us in person at the clinic, where
              our friendly staff will be happy to assist you with your registration.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted-foreground sm:text-xl">
              At Valleyview Medical Centre, we are committed to providing a smooth and
              hassle-free experience as you begin your healthcare journey with us.
              We look forward to welcoming you and meeting your medical needs with
              compassionate, high-quality care.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {LOCATIONS.map((location) => (
                <span
                  key={location.id}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-sm font-medium text-secondary shadow-[0_14px_32px_-24px_rgba(28,46,74,0.4)]"
                >
                  <span
                    className={
                      location.isComingSoon
                        ? "size-2 rounded-full bg-accent-warm"
                        : "size-2 rounded-full bg-primary"
                    }
                    aria-hidden="true"
                  />
                  {location.name}
                  {location.isComingSoon ? " Coming Soon" : ""}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-2xl px-6 text-base shadow-[0_18px_36px_-22px_rgba(36,138,126,0.58)]"
              >
                <Link href="/contact">
                  View Registration Details
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-2xl border-primary/20 bg-white/85 px-6 text-base text-secondary hover:border-primary/35 hover:bg-primary/5"
              >
                <a
                  href={
                    preferredLocation?.phone
                      ? `tel:${preferredLocation.phone.replace(/-/g, "")}`
                      : "/contact"
                  }
                >
                  <PhoneCall className="size-4" aria-hidden="true" />
                  {preferredLocation?.phone
                    ? `Call ${preferredLocation.shortName}: ${preferredLocation.phone}`
                    : "View Clinic Contacts"}
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal index={1}>
            <Link
              href={`/locations/${activeLocation.slug}`}
              className="group relative block overflow-hidden rounded-[32px] border border-white/75 bg-white/90 shadow-[0_28px_70px_-36px_rgba(28,46,74,0.34)] ring-1 ring-black/5"
            >
              <div className="relative min-h-[420px] sm:min-h-[520px]">
                <Image
                  src={activeLocationImage}
                  alt={`${activeLocation.shortName} Valleyview Medical Centre location`}
                  fill
                  placeholder="blur"
                  blurDataURL={LOCATION_IMAGE_BLUR}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,18,31,0.08)_0%,rgba(9,18,31,0.16)_34%,rgba(9,18,31,0.84)_100%)]"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/72">
                        {preferredLocation ? "Preferred Clinic" : "Featured Location"}
                      </p>
                      <p className="mt-2 text-3xl font-semibold tracking-tight">
                        {activeLocation.name}
                      </p>
                      <p className="mt-3 flex max-w-md items-start gap-2 text-sm leading-6 text-white/82">
                        <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span>
                          {activeLocation.address}, {activeLocation.city},{" "}
                          {activeLocation.province} {activeLocation.postalCode}
                        </span>
                      </p>
                    </div>
                    {preferredLocation ? (
                      <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
                        Selected
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    View location details
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
