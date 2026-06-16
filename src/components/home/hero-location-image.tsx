"use client"

import * as React from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import { LOCATIONS, type ClinicLocation } from "@/lib/constants"

const DEFAULT_LOCATION_SLUG = "lansdowne-mall"
const DEFAULT_HERO_IMAGE_SRC = "/images/sections/home-care-photo-desktop-v2.png"
const PETERBOROUGH_PHARMACY_HERO_IMAGE_SRC =
  "/images/sections/home-care-photo-desktop-variation-1-4k.png"

const HERO_IMAGE_BY_LOCATION_SLUG: Partial<Record<ClinicLocation["slug"], string>> =
  {
    "lansdowne-mall": DEFAULT_HERO_IMAGE_SRC,
    "peterborough-pharmacy": PETERBOROUGH_PHARMACY_HERO_IMAGE_SRC,
  }

function findLocationByQuery(value: string | null) {
  if (!value) {
    return null
  }

  const normalizedValue = value.trim().toLowerCase()

  return (
    LOCATIONS.find((location) => {
      if (location.isComingSoon) {
        return false
      }

      return [
        location.slug,
        location.shortName,
        location.city,
        location.name,
      ].some((candidate) => candidate.toLowerCase() === normalizedValue)
    }) ?? null
  )
}

export function HeroLocationImage() {
  const searchParams = useSearchParams()
  const requestedLocation = findLocationByQuery(searchParams.get("location"))
  const { preferredLocation, hasHydrated, setPreferredLocation } =
    usePreferredLocation()

  React.useEffect(() => {
    if (
      hasHydrated &&
      requestedLocation &&
      requestedLocation.slug !== preferredLocation?.slug
    ) {
      setPreferredLocation(requestedLocation.slug)
    }
  }, [
    hasHydrated,
    preferredLocation?.slug,
    requestedLocation,
    setPreferredLocation,
  ])

  const activeLocation = hasHydrated
    ? requestedLocation ?? preferredLocation
    : null
  const desktopImageSrc =
    HERO_IMAGE_BY_LOCATION_SLUG[
      activeLocation?.slug ?? DEFAULT_LOCATION_SLUG
    ] ?? DEFAULT_HERO_IMAGE_SRC

  return (
    <>
      <Image
        src="/images/sections/home-care-photo-mobile-v2.png"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 767px) 100vw, 0px"
        className="object-cover object-[62%_22%] md:hidden"
      />
      <Image
        src={desktopImageSrc}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 767px) 0px, 100vw"
        className="hidden object-cover object-[68%_center] md:block"
      />
    </>
  )
}

export function StaticHeroImageFallback() {
  return (
    <>
      <Image
        src="/images/sections/home-care-photo-mobile-v2.png"
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 767px) 100vw, 0px"
        className="object-cover object-[62%_22%] md:hidden"
      />
      <Image
        src={DEFAULT_HERO_IMAGE_SRC}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 767px) 0px, 100vw"
        className="hidden object-cover object-[68%_center] md:block"
      />
    </>
  )
}
