import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import {
  ActivitySquare,
  ArrowRight,
  Baby,
  ClipboardCheck,
  FileText,
  FlaskConical,
  HeartPulse,
  Stethoscope,
  Users,
  Bandage,
} from "lucide-react"

import { Button } from "@/components/ui/button"

interface ServiceArea {
  title: string
  icon: LucideIcon
}

const SERVICE_AREAS: ServiceArea[] = [
  {
    title: "Walk-In Assessments",
    icon: Stethoscope,
  },
  {
    title: "Family Medicine",
    icon: Users,
  },
  {
    title: "Routine Check-Ups",
    icon: ClipboardCheck,
  },
  {
    title: "Chronic Disease Care",
    icon: HeartPulse,
  },
  {
    title: "Specialist Referrals",
    icon: FileText,
  },
  {
    title: "Pediatrics",
    icon: Baby,
  },
  {
    title: "Women's Health",
    icon: ActivitySquare,
  },
  {
    title: "Lab Services",
    icon: FlaskConical,
  },
  {
    title: "Minor Procedures",
    icon: Bandage,
  },
]

export function ServicesGrid() {
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FBFCFB_0%,#F4F7F6_100%)] py-18 md:py-24"
      aria-labelledby="services-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-primary/6 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-14 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(36,138,126,0.10)_0%,_rgba(36,138,126,0)_72%)]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary/70">
            Our Service Areas
          </p>
          <h2
            id="services-heading"
            className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-secondary sm:text-5xl md:text-6xl"
          >
            Comprehensive Care for Everyday Health Needs
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
            ValleyView Medical Centre supports Peterborough families with routine check-ups,
            walk-in assessments, chronic care support, referrals, pediatrics,
            lab services, and minor procedures across both clinic locations.
          </p>
        </div>

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_AREAS.map(({ title, icon: Icon }) => (
            <li key={title}>
              <article className="group flex min-h-full flex-col items-center rounded-[30px] border border-white/80 bg-white px-6 py-8 text-center shadow-[0_24px_60px_-32px_rgba(28,46,74,0.35)] ring-1 ring-black/4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_70px_-32px_rgba(28,46,74,0.4)]">
                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#F6D8D3] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
                  <Icon
                    className="size-14 text-secondary"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-7 max-w-[12ch] text-balance text-2xl font-semibold tracking-tight text-primary underline decoration-primary/45 underline-offset-6">
                  {title}
                </h3>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-2xl px-6 text-base shadow-[0_18px_36px_-22px_rgba(36,138,126,0.58)]"
          >
            <Link href="/services">
              View All Services
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
