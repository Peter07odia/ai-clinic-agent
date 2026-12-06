"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

import { RevealGroup } from "@/components/motion/reveal-group"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import {
  TEAM_LOCATIONS,
  TEAM_MEMBER_BIOS,
  getTeamMemberAppearances,
  getTeamMemberImageSrc,
  isTeamLogoImage,
} from "@/lib/team"
import { cn } from "@/lib/utils"

export function TeamPreview() {
  const { preferredLocation, hasHydrated } = usePreferredLocation()
  const activeTeam =
    TEAM_LOCATIONS.find(
      (team) => hasHydrated && team.locationSlug === preferredLocation?.slug
    ) ?? TEAM_LOCATIONS[0]
  const locationName = activeTeam.locationName.replace(
    "Valleyview Medical Centre - ",
    ""
  )
  const physicians = TEAM_MEMBER_BIOS.filter((bio) =>
    hasHydrated && getTeamMemberAppearances(bio.id).some(
      (appearance) =>
        appearance.sectionTitle === "Doctors" &&
        appearance.locationSlug === activeTeam.locationSlug
    )
  )

  return (
    <section
      id="meet-our-team"
      aria-labelledby="team-preview-heading"
      aria-busy={!hasHydrated}
      className="scroll-mt-32 border-b border-border/60 bg-muted/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Your care. Our people.
            </p>
            <h2
              id="team-preview-heading"
              className="mt-4 text-4xl font-semibold tracking-tight text-secondary sm:text-5xl"
            >
              Meet Our Team
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
              Get to know the family physicians caring for individuals and
              families at {hasHydrated ? `our ${locationName} clinic` : "your selected clinic"}.
            </p>
          </div>
          <Link
            href="/team"
            className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-3 rounded-lg border border-primary/30 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            Explore our full team
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <RevealGroup
          as="ul"
          itemAs="li"
          key={activeTeam.locationSlug}
          className="grid min-h-[394px] grid-cols-[minmax(0,300px)] gap-5 sm:grid-cols-[repeat(2,minmax(0,300px))]"
        >
          {physicians.map((physician) => {
            const imageSrc = getTeamMemberImageSrc(physician.id)
            const [credentials, role] = physician.role.split(" | ")

            return (
              <article
                key={physician.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card"
              >
                <div className="relative aspect-[8/5] overflow-hidden border-b border-border/50 bg-white">
                  <Image
                    src={imageSrc}
                    alt={isTeamLogoImage(imageSrc) ? "" : physician.name}
                    fill
                    sizes="(max-width: 332px) calc(100vw - 32px), 300px"
                    className={cn(
                      "motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]",
                      isTeamLogoImage(imageSrc)
                        ? "object-contain p-12"
                        : "object-cover"
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      {locationName}
                    </p>
                  </div>
                  <h3 className="text-xl font-semibold leading-tight tracking-tight text-secondary">
                    {physician.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{role}</p>
                  <p className="mt-1 text-sm font-medium text-secondary/80">
                    {credentials}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      href={`/staff/${physician.id}`}
                      aria-label={`View profile of ${physician.name}`}
                      className="flex min-h-11 items-center justify-between gap-3 border-t border-border pt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                    >
                      View profile
                      <ArrowRight
                        className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
