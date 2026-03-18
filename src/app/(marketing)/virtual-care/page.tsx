import type { Metadata } from "next"
import Link from "next/link"
import {
  CalendarCheck,
  Video,
  ClipboardCheck,
  Shield,
  Clock,
  Home,
  Pill,
  Stethoscope,
} from "lucide-react"

import { PageHero } from "@/components/shared/page-hero"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Virtual Care",
  description:
    "See a Valley View Medical Centre doctor from home via secure video consultation. Ideal for prescription renewals, follow-ups, mental health check-ins, and minor health concerns. Available to registered patients in Ontario.",
}

const STEPS = [
  {
    icon: CalendarCheck,
    title: "Book Online",
    description:
      "Choose a virtual visit time that works for you through our online booking system. Same-day appointments are often available.",
  },
  {
    icon: Video,
    title: "Connect via Video",
    description:
      "Join your secure video appointment from any device. No app download required — just a browser, camera, and internet connection.",
  },
  {
    icon: ClipboardCheck,
    title: "Follow Up",
    description:
      "Receive prescriptions, referrals, or follow-up instructions electronically. Lab requisitions can be sent directly to your preferred lab.",
  },
]

const BENEFITS = [
  {
    icon: Home,
    title: "Care from Home",
    description:
      "No travel, no waiting rooms. See your doctor from anywhere in Ontario with a stable internet connection.",
  },
  {
    icon: Clock,
    title: "Shorter Wait Times",
    description:
      "Virtual appointments typically have shorter wait times than in-person visits, getting you seen faster.",
  },
  {
    icon: Pill,
    title: "Prescription Renewals",
    description:
      "Renew your regular medications without an in-person visit. Prescriptions are sent directly to your pharmacy.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Our video platform is PHIPA-compliant, ensuring your health information stays protected and confidential.",
  },
  {
    icon: Stethoscope,
    title: "Same Trusted Doctors",
    description:
      "Virtual visits are conducted by the same physicians you see at our clinics. Continuity of care, delivered digitally.",
  },
  {
    icon: ClipboardCheck,
    title: "OHIP Covered",
    description:
      "Virtual care consultations for medically necessary services are covered by your Ontario health card.",
  },
]

export default function VirtualCarePage() {
  return (
    <>
      <PageHero
        title="Virtual Care"
        description="Connect with a Valley View Medical Centre physician from the comfort of your home. Secure video consultations for prescription renewals, follow-ups, and minor health concerns."
      />

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="Three simple steps to see a doctor from home"
        />
        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="relative text-center">
                <div
                  className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary"
                  aria-hidden="true"
                >
                  <Icon className="size-7" />
                </div>
                <span
                  className="absolute -top-2 left-1/2 -translate-x-1/2 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose Virtual Care"
            subtitle="Convenient, secure, and covered by OHIP"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon
              return (
                <Card key={benefit.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </div>
                    <CardTitle className="text-base font-semibold">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-primary/5 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ready to See a Doctor from Home?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Book a virtual care appointment today. Available to registered
            patients with a valid Ontario health card.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/book?service=virtual-care">
                Book a Virtual Visit
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
