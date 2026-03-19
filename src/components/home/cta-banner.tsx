import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Clock } from "lucide-react"

export function CtaBanner() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-r from-primary via-primary to-secondary py-16 text-primary-foreground md:py-20"
      aria-labelledby="cta-heading"
    >
      {/* Diagonal line pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)",
        }}
      />

      {/* Decorative floating shapes */}
      <div
        className="pointer-events-none absolute -left-10 top-1/4 size-40 rounded-full bg-white/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-6 bottom-1/4 size-56 rounded-full bg-white/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/4 top-0 size-24 rounded-full bg-white/[0.03]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/3 size-32 rounded-full bg-white/[0.03]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto flex flex-col items-center gap-8 px-4 text-center">
        <div className="flex flex-col items-center gap-4">
          <h2
            id="cta-heading"
            className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
          >
            Skip the Wait &mdash; Book Online
          </h2>
          <p className="max-w-md text-lg text-primary-foreground/80">
            Book your appointment in under 2 minutes. Walk-ins are always
            welcome at all three locations.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <Button
            asChild
            size="lg"
            className="gap-2 bg-accent-warm px-7 py-3 text-base font-semibold text-secondary shadow-lg transition-all duration-200 hover:bg-accent-warm/90 hover:shadow-accent-warm/25 hover:shadow-xl"
          >
            <Link href="/book">
              <Calendar className="size-4" aria-hidden="true" data-icon="inline-start" />
              Book Now
            </Link>
          </Button>

          {/* Stats badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90 backdrop-blur-sm">
              <Users className="size-3.5" aria-hidden="true" />
              2,500+ Patients Served Monthly
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90 backdrop-blur-sm">
              <Clock className="size-3.5" aria-hidden="true" />
              &lt; 15 min Average Wait
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
