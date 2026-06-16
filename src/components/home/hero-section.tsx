import Link from "next/link"
import { Suspense } from "react"
import { Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  HeroLocationImage,
  StaticHeroImageFallback,
} from "@/components/home/hero-location-image"

export function HeroSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-slate-950"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Suspense fallback={<StaticHeroImageFallback />}>
          <HeroLocationImage />
        </Suspense>
      </div>

      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,26,0.16)_0%,rgba(8,15,26,0.3)_100%)] md:bg-[linear-gradient(90deg,rgba(8,15,26,0.82)_0%,rgba(8,15,26,0.72)_30%,rgba(8,15,26,0.34)_56%,rgba(8,15,26,0.08)_74%,rgba(8,15,26,0)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,26,0.3)_0%,rgba(8,15,26,0)_22%,rgba(8,15,26,0)_72%,rgba(8,15,26,0.22)_100%)]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto flex min-h-[calc(100svh-7rem)] max-h-[820px] items-end px-4 pb-10 pt-16 sm:pb-16 sm:pt-24 md:min-h-[640px] md:items-center md:py-20 lg:min-h-[720px]">
        <div className="w-full max-w-[34rem] text-white">
          <div className="mb-5 flex max-w-full items-start gap-3 text-white/92 sm:mb-8 sm:items-center sm:gap-4">
            <span className="relative block size-6 shrink-0 rounded-full border-[3px] border-white/92 sm:size-8">
              <span className="absolute -right-1 -top-1 block size-2.5 rounded-full bg-white sm:size-3" />
            </span>
            <p className="min-w-0 max-w-[22rem] text-sm font-medium leading-6 tracking-normal text-white/92 sm:max-w-none sm:text-[1.05rem] md:text-[1.15rem]">
              Two Peterborough clinics. One coordinated care team.
            </p>
          </div>

          <h1
            id="hero-heading"
            className="max-w-full text-[clamp(2.35rem,10.8vw,4rem)] font-semibold uppercase leading-[0.96] tracking-normal text-white sm:text-[clamp(3.2rem,10vw,6.2rem)] sm:leading-[0.92]"
          >
            <span className="block">Valleyview</span>
            <span className="block">Medical Centre</span>
          </h1>

          <p className="mt-5 max-w-[22rem] text-[clamp(1.15rem,5.8vw,1.65rem)] font-medium leading-tight tracking-normal text-white/92 sm:mt-7 sm:max-w-none sm:text-[clamp(1.5rem,4.2vw,2.45rem)]">
            Peterborough family practice and walk-in care.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
            <Button
              asChild
              size="lg"
              className="min-h-13 flex-1 basis-[10rem] rounded-full bg-primary px-4 text-sm text-primary-foreground shadow-[0_22px_48px_-22px_rgba(0,0,0,0.55)] hover:bg-primary/90 sm:flex-none sm:basis-auto sm:px-6 sm:text-base"
            >
              <Link href="/book">
                <Calendar
                  className="size-4"
                  aria-hidden="true"
                  data-icon="inline-start"
                />
                Book Your Visit
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-13 flex-1 basis-[10rem] rounded-full border-white/28 bg-white/10 px-4 text-sm text-white backdrop-blur-sm hover:bg-white/16 hover:text-white sm:flex-none sm:basis-auto sm:px-6 sm:text-base"
            >
              <Link href="/locations">
                <MapPin
                  className="size-4"
                  aria-hidden="true"
                  data-icon="inline-start"
                />
                Find a Location
              </Link>
            </Button>
          </div>

        </div>
      </div>
    </section>
  )
}
