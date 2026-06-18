"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

import {
  type LocationTeam,
  type TeamSection,
  TEAM_LOCATIONS,
  getTeamBio,
  getTeamMemberImageSrc,
  isTeamLogoImage,
} from "@/lib/team"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

function formatSectionTitle(title: string) {
  return title === "Management" ? "Management Team" : title
}

function getLocationTeam(locationSlug?: string) {
  return (
    TEAM_LOCATIONS.find((team) => team.locationSlug === locationSlug) ??
    TEAM_LOCATIONS[0]
  )
}

function TeamRolePanel({
  team,
  section,
}: {
  team: LocationTeam
  section: TeamSection
}) {
  return (
    <section>
      <h3 className="sr-only">{formatSectionTitle(section.title)}</h3>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {section.members.map((member) => {
          const bio = getTeamBio(member.bioId)
          const imageSrc = getTeamMemberImageSrc(member.bioId)

          return (
            <article
              key={`${team.locationSlug}-${section.title}-${member.name}-${member.role}`}
              className="text-center"
            >
              <div className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-lg bg-white">
                <Image
                  src={imageSrc}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1280px) 40vw, 280px"
                  className={cn(
                    isTeamLogoImage(imageSrc)
                      ? "object-contain p-8"
                      : "object-cover"
                  )}
                />
              </div>

              <p className="mt-4 text-sm font-medium text-foreground">
                {member.role}
              </p>
              <h4 className="mt-3 text-xl font-semibold leading-tight text-blue-600">
                {member.name}
              </h4>

              {bio ? (
                <Link
                  href={`/staff/${bio.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Read bio
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function LocationTeamSection() {
  const { preferredLocation, hasHydrated } = usePreferredLocation()
  const activeTeam = getLocationTeam(
    hasHydrated ? preferredLocation?.slug : undefined
  )
  const [activeRoleTab, setActiveRoleTab] = React.useState(
    activeTeam.sections[0].title
  )

  React.useEffect(() => {
    setActiveRoleTab(activeTeam.sections[0].title)
  }, [activeTeam.locationSlug, activeTeam.sections])

  React.useEffect(() => {
    if (
      !activeTeam.sections.some((section) => section.title === activeRoleTab)
    ) {
      setActiveRoleTab(activeTeam.sections[0].title)
    }
  }, [activeRoleTab, activeTeam])

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary/75">
          Peterborough Team
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-secondary sm:text-5xl">
          Shared support across both clinics
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Management and administrative staff currently support both locations.
          Confirmed physician profiles are shown only for the location they are
          assigned to.
        </p>
      </div>

      <article id={activeTeam.locationSlug} className="scroll-mt-32">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
              <MapPin className="size-4" aria-hidden="true" />
              {activeTeam.locationName}
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {activeTeam.locationName} Team
            </h2>
          </div>
          <Link
            href={`/locations/${activeTeam.locationSlug}`}
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View clinic details
          </Link>
        </div>
      </article>

      <Tabs
        value={activeRoleTab}
        onValueChange={setActiveRoleTab}
        className="gap-8"
      >
        <div className="flex justify-center overflow-x-auto pb-2">
          <TabsList className="h-auto min-w-max justify-center rounded-2xl border border-border/70 bg-white/85 p-1.5 shadow-[0_18px_48px_-34px_rgba(28,46,74,0.45)] sm:min-w-0">
            {activeTeam.sections.map((section) => (
              <TabsTrigger
                key={`${activeTeam.locationSlug}-${section.title}`}
                value={section.title}
                className="h-11 flex-none rounded-xl px-4 text-sm sm:px-5"
              >
                {formatSectionTitle(section.title)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {activeTeam.sections.map((section) => (
          <TabsContent
            key={`${activeTeam.locationSlug}-${section.title}`}
            value={section.title}
            className="mt-0"
          >
            <TeamRolePanel team={activeTeam} section={section} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
