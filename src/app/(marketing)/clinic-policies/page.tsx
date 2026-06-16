import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Clock,
  FileText,
  FlaskConical,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react"

import {
  CLINIC_POLICIES,
  formatLocationAddress,
  LOCATIONS,
  UNINSURED_SERVICE_FEES,
} from "@/lib/constants"
import { PageHero } from "@/components/shared/page-hero"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Clinic Policies",
  description:
    "Review Valleyview Medical Centre policies for health cards, uninsured services, test results, prescription renewals, cancellations, patient rights, and more.",
}

const POLICY_ICONS = {
  "health-card": ShieldCheck,
  "uninsured-services": FileText,
  "test-results": FlaskConical,
  "respectful-workplace": HeartHandshake,
  "medical-appointments": CalendarDays,
  "check-in": ClipboardCheck,
  "prescription-renewal": Stethoscope,
  cancellation: Clock,
  "no-show-fee": Clock,
  "patient-responsibility": Users,
  "patient-rights": ShieldCheck,
} as const

export default function ClinicPoliciesPage() {
  return (
    <>
      <PageHero
        title="Clinic Policies & Patient Information"
        description="Everything patients commonly need before a visit: health card rules, uninsured services, test-result timelines, prescription renewals, cancellation expectations, and patient rights at Valleyview Medical Centre."
      >
        <div className="flex flex-wrap gap-3">
          <span className="rounded-full border border-primary/15 bg-white/85 px-4 py-2 text-sm font-medium text-secondary shadow-sm">
            Bring your health card
          </span>
          <span className="rounded-full border border-primary/15 bg-white/85 px-4 py-2 text-sm font-medium text-secondary shadow-sm">
            24-hour cancellation notice
          </span>
          <span className="rounded-full border border-primary/15 bg-white/85 px-4 py-2 text-sm font-medium text-secondary shadow-sm">
            Uninsured fee schedule included
          </span>
        </div>
      </PageHero>

      <section className="relative overflow-hidden py-16 md:py-20">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-primary/6 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/70">
              Patient Reference
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-secondary sm:text-5xl">
              Policies organized for real visits, not fine print
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Use these sections to find exactly what to bring, how cancellations
              work, what test-result follow-up looks like, and which services
              may not be covered by OHIP.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {CLINIC_POLICIES.map((policy) => {
              const Icon = POLICY_ICONS[policy.iconKey]

              return (
                <a
                  key={policy.slug}
                  href={`#${policy.slug}`}
                  className="group rounded-[28px] border border-primary/10 bg-white px-6 py-6 shadow-[0_24px_70px_-34px_rgba(28,46,74,0.28)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_28px_70px_-34px_rgba(28,46,74,0.36)]"
                >
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-[#F6D8D3] text-secondary">
                    <Icon className="size-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-secondary">
                    {policy.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {policy.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Jump to section
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#F8FBFA_0%,#FFFFFF_100%)] py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[28px] border border-primary/10 bg-white px-5 py-6 shadow-[0_22px_60px_-34px_rgba(28,46,74,0.28)] ring-1 ring-black/5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary/70">
                  Quick Navigation
                </p>
                <nav aria-label="Clinic policy sections" className="mt-4">
                  <ul className="space-y-2">
                    {CLINIC_POLICIES.map((policy) => (
                      <li key={policy.slug}>
                        <a
                          href={`#${policy.slug}`}
                          className="block rounded-2xl px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-primary/6 hover:text-primary"
                        >
                          {policy.title}
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#uninsured-fee-schedule"
                        className="block rounded-2xl px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-primary/6 hover:text-primary"
                      >
                        Uninsured Fee Schedule
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>

              <div className="rounded-[28px] border border-primary/10 bg-secondary px-5 py-6 text-secondary-foreground shadow-[0_22px_60px_-34px_rgba(28,46,74,0.45)]">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-foreground/70">
                  Have a question?
                </p>
                <p className="mt-3 text-sm leading-7 text-secondary-foreground/85">
                  Reach the clinic directly if you are unsure about fees,
                  paperwork, prescription renewals, or which location is best
                  for your visit.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button asChild variant="secondary" className="justify-start">
                    <Link href="/contact">
                      <Mail className="size-4" aria-hidden="true" />
                      Contact a Clinic
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="justify-start border-white/20 bg-white/10 text-secondary-foreground hover:bg-white/15"
                  >
                    <Link href="/locations">
                      <MapPin className="size-4" aria-hidden="true" />
                      View All Locations
                    </Link>
                  </Button>
                </div>
              </div>
            </aside>

            <div className="space-y-6">
              {CLINIC_POLICIES.map((policy) => {
                const Icon = POLICY_ICONS[policy.iconKey]

                return (
                  <article
                    key={policy.slug}
                    id={policy.slug}
                    className="scroll-mt-24 rounded-[32px] border border-primary/10 bg-white px-6 py-7 shadow-[0_24px_70px_-36px_rgba(28,46,74,0.26)] ring-1 ring-black/5 sm:px-8"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <div className="flex size-16 shrink-0 items-center justify-center rounded-[22px] bg-primary/10 text-primary">
                        <Icon className="size-8" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary/70">
                          Policy
                        </p>
                        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-secondary">
                          {policy.title}
                        </h2>
                        <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
                          {policy.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {policy.body.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-8 text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </article>
                )
              })}

              <section
                id="uninsured-fee-schedule"
                className="scroll-mt-24 overflow-hidden rounded-[32px] border border-primary/10 bg-white shadow-[0_24px_70px_-36px_rgba(28,46,74,0.26)] ring-1 ring-black/5"
              >
                <div className="border-b border-primary/10 px-6 py-7 sm:px-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary/70">
                    Reference Pricing
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-secondary">
                    Uninsured Services Fee Schedule
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
                    Prices may vary based on complexity and any additional
                    documentation or medical review required.
                  </p>
                </div>

                <div className="overflow-x-auto px-4 py-4 sm:px-6 sm:py-6">
                  <table className="min-w-full border-separate border-spacing-0" aria-label="Uninsured service fee schedule">
                    <thead>
                      <tr>
                        <th className="border-b border-primary/10 px-4 py-3 text-left text-sm font-semibold uppercase tracking-[0.16em] text-secondary/75">
                          Service
                        </th>
                        <th className="border-b border-primary/10 px-4 py-3 text-left text-sm font-semibold uppercase tracking-[0.16em] text-secondary/75">
                          Cost Range
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {UNINSURED_SERVICE_FEES.map((item, index) => (
                        <tr key={item.service} className={index % 2 === 0 ? "bg-primary/[0.03]" : "bg-transparent"}>
                          <td className="px-4 py-3 text-sm font-medium text-secondary">
                            {item.service}
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {item.costRange}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-[32px] bg-[linear-gradient(135deg,#12443F_0%,#1F5B55_100%)] px-6 py-7 text-primary-foreground shadow-[0_24px_70px_-36px_rgba(18,68,63,0.6)] sm:px-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                  Clinic Contacts
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  Reach the right location directly
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {LOCATIONS.map((location) => (
                    <div
                      key={location.id}
                      className="rounded-[24px] border border-white/12 bg-white/8 px-5 py-5 backdrop-blur-sm"
                    >
                      <h3 className="text-xl font-semibold">{location.shortName}</h3>
                      <div className="mt-4 space-y-2 text-sm text-primary-foreground/85">
                        <p className="flex items-start gap-2">
                          <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                          <span>{formatLocationAddress(location)}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Phone className="size-4 shrink-0" aria-hidden="true" />
                          {location.phone ? (
                            <a href={`tel:${location.phone.replace(/-/g, "")}`} className="transition-colors hover:text-white">
                              {location.phone}
                            </a>
                          ) : (
                            <span>Coming soon</span>
                          )}
                        </p>
                        {location.email ? (
                          <p className="flex items-center gap-2">
                            <Mail className="size-4 shrink-0" aria-hidden="true" />
                            <a href={`mailto:${location.email}`} className="transition-colors hover:text-white">
                              {location.email}
                            </a>
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
