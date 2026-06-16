import type { Metadata } from "next"
import Link from "next/link"
import { Heart, Users, Lightbulb, ShieldCheck } from "lucide-react"

import { PageHero } from "@/components/shared/page-hero"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Valleyview Medical Centre, a trusted walk-in clinic and family practice serving Peterborough through Lansdowne Mall and Peterborough Pharmacy locations.",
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
      "With two Peterborough locations, walk-in availability, and direct clinic contacts, we make it easier for local families to access healthcare.",
  },
  {
    icon: ShieldCheck,
    title: "Community Focus",
    description:
      "We are focused on Peterborough patients and the practical care needs of families in the surrounding community.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "From online booking to digital health records, we embrace technology that improves the patient experience.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Valley View Medical Centre"
        description="Providing accessible, patient-centred healthcare to families across Peterborough. Walk-in and family practice care you can count on."
        imageSrc="/images/sections/about-community-illustration.png"
        imagePriority
      />

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Mission"
          subtitle="Committed to accessible healthcare in Peterborough"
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
            With clinics at Lansdowne Mall and Peterborough Pharmacy, we serve
            patients across Peterborough. Whether you
            need a same-day walk-in visit or ongoing family care, our team is
            here for you.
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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading
            title="Our Team"
            subtitle="Confirmed physicians, administrators, and clinic leadership across both Peterborough locations"
            align="left"
          />
          <p className="text-base leading-relaxed text-muted-foreground">
            Our team page includes location-specific staff lists and available
            bios for Valleyview Medical Centre clinicians and pharmacy partners.
          </p>
          <Button asChild className="mt-6">
            <Link href="/team">Meet the team</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
