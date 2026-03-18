import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TrustBadges } from "@/components/shared/trust-badges"
import {
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  Activity,
} from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 md:py-32" aria-labelledby="hero-heading">
      <div className="container mx-auto flex flex-col items-center gap-12 px-4 lg:flex-row lg:gap-16">
        {/* Left content */}
        <div className="flex flex-1 flex-col gap-6 lg:w-1/2">
          <h1
            id="hero-heading"
            className="text-5xl font-bold tracking-tight md:text-6xl"
          >
            Your Health, Our Priority
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            Walk-in care, family practice &amp; virtual visits across Durham
            Region. No referral needed &mdash; OHIP accepted.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/book">Book Your Visit</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/locations">Find a Location</Link>
            </Button>
          </div>
          <TrustBadges />
        </div>

        {/* Right decorative illustration */}
        <div
          className="relative flex flex-1 items-center justify-center lg:w-1/2"
          aria-hidden="true"
        >
          <div className="relative h-72 w-72 md:h-96 md:w-96">
            {/* Gradient blob background */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-accent-warm/20 blur-3xl" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/10 to-primary/5" />

            {/* Medical icons positioned around the blob */}
            <div className="absolute left-1/2 top-6 -translate-x-1/2 rounded-xl bg-primary/10 p-3 text-primary shadow-sm">
              <HeartPulse className="size-7" />
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-primary/10 p-3 text-primary shadow-sm">
              <Stethoscope className="size-7" />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-primary/10 p-3 text-primary shadow-sm">
              <ShieldCheck className="size-7" />
            </div>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-primary/10 p-3 text-primary shadow-sm">
              <Activity className="size-7" />
            </div>

            {/* Center cross */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                className="text-primary/30"
              >
                <rect
                  x="28"
                  y="8"
                  width="24"
                  height="64"
                  rx="4"
                  fill="currentColor"
                />
                <rect
                  x="8"
                  y="28"
                  width="64"
                  height="24"
                  rx="4"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
