import type { Metadata } from "next"
import { Heart, Users, Lightbulb, ShieldCheck } from "lucide-react"

import { PageHero } from "@/components/shared/page-hero"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Valley View Medical Centre, a trusted walk-in clinic and family practice serving Durham Region with locations in Whitby, Oshawa, and Courtice. Committed to accessible, quality healthcare.",
}

const VALUES = [
  {
    icon: Heart,
    title: "Quality Care",
    description:
      "We deliver thorough, evidence-based medical care with compassion. Every patient receives the time and attention they deserve.",
  },
  {
    icon: Users,
    title: "Accessibility",
    description:
      "With three locations, walk-in availability, and virtual care, we make it easy for Durham Region families to access healthcare when they need it.",
  },
  {
    icon: ShieldCheck,
    title: "Community Focus",
    description:
      "We are deeply rooted in Whitby, Oshawa, and Courtice. Our physicians live and work in Durham Region, understanding the needs of our community.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "From virtual care consultations to online booking and digital health records, we embrace technology that improves the patient experience.",
  },
]

const TEAM_MEMBERS = [
  {
    name: "Dr. A. Patel",
    role: "Family Physician",
    location: "Whitby",
  },
  {
    name: "Dr. S. Nguyen",
    role: "Family Physician",
    location: "Oshawa",
  },
  {
    name: "Dr. M. Thompson",
    role: "Family Physician",
    location: "Courtice",
  },
  {
    name: "Dr. R. Okafor",
    role: "Walk-In Physician",
    location: "All Locations",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Valley View Medical Centre"
        description="Providing accessible, patient-centred healthcare to families across Durham Region since our founding. Walk-in and family practice care you can count on."
      />

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Mission"
          subtitle="Committed to accessible healthcare in Durham Region"
          align="left"
        />
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Valley View Medical Centre was founded with a clear purpose: to
            provide high-quality, accessible healthcare to every member of our
            community. We believe that seeing a doctor should be straightforward
            — no long waits, no barriers, and no compromise on care.
          </p>
          <p>
            With three clinics in Whitby, Oshawa, and Courtice, we serve
            thousands of patients across Durham Region each year. Whether you
            need a same-day walk-in visit, ongoing family care, or a virtual
            consultation from home, our team is here for you.
          </p>
          <p>
            All medically necessary services are covered by OHIP. We are
            currently accepting new family practice patients at select locations.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} className="h-full">
                  <CardHeader>
                    <div
                      className="mb-2 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="size-6" />
                    </div>
                    <CardTitle className="text-lg font-semibold">
                      {value.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Physicians"
          subtitle="Experienced, caring doctors dedicated to your health"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <Card key={member.name} className="h-full text-center">
              <CardHeader>
                <div
                  className="mx-auto mb-3 flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground"
                  aria-hidden="true"
                >
                  <span className="text-2xl font-semibold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <CardTitle className="text-base font-semibold">
                  {member.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                <p className="mt-1 text-xs text-muted-foreground/70">
                  {member.location}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  )
}
