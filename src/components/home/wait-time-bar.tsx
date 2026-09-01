import Image from "next/image"

import { RevealGroup } from "@/components/motion/reveal-group"

const CARE_HIGHLIGHTS = [
  {
    title: "Experienced Physicians",
    description: "Compassionate walk-in and family care from a team focused on clear, confident treatment.",
    imageSrc: "/images/home-highlights/experienced-physicians.png",
  },
  {
    title: "OHIP Accepted",
    description: "Medically necessary visits are covered, making quality care easier to access when you need it.",
    imageSrc: "/images/home-highlights/ohip-accepted.png",
  },
  {
    title: "Same-Day Access",
    description: "Get seen quickly for everyday illnesses, follow-ups, and urgent concerns without extra friction.",
    imageSrc: "/images/home-highlights/same-day-access.png",
  },
  {
    title: "2 Peterborough Clinics",
    description: "Lansdowne Mall and Peterborough Pharmacy give patients two local access points for care.",
    imageSrc: "/images/home-highlights/durham-locations.png",
  },
]

export function WaitTimeBar() {
  return (
    <section
      className="relative overflow-hidden py-16 md:py-24"
      aria-labelledby="care-highlights-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/80 via-primary/3 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(36,138,126,0.08)_0%,_rgba(36,138,126,0)_72%)]"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/70">
            Why Patients Choose ValleyView Medical Centre
          </p>
          <h2
            id="care-highlights-heading"
            className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-secondary sm:text-5xl md:text-6xl"
          >
            Quality Care, Right When You Need It
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Our clinics are designed for real-life healthcare needs: trusted physicians,
            same-day access, and convenient care across Peterborough without unnecessary friction.
          </p>
        </div>

        <RevealGroup className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {CARE_HIGHLIGHTS.map((highlight) => {
            return (
              <article
                key={highlight.title}
                className="group flex flex-col items-center text-center"
              >
                <div className="transition-transform duration-300 group-hover:-translate-y-1">
                  <Image
                    src={highlight.imageSrc}
                    alt=""
                    width={176}
                    height={176}
                    sizes="(max-width: 640px) 144px, 176px"
                    className="h-36 w-36 object-contain md:h-40 md:w-40"
                  />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-secondary underline decoration-secondary/45 underline-offset-6">
                  {highlight.title}
                </h3>
                <p className="mt-3 max-w-xs text-base leading-7 text-muted-foreground">
                  {highlight.description}
                </p>
              </article>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
