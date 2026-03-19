"use client"

import Link from "next/link"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"

import type { ClinicLocation } from "@/lib/constants"
import { isLocationOpen, getTodayHours, formatTime } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface LocationCardProps {
  location: ClinicLocation
  waitMinutes?: number
}

export function LocationCard({ location, waitMinutes }: LocationCardProps) {
  const open = isLocationOpen(location)
  const todayHours = getTodayHours(location)

  return (
    <div className="group h-full overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-lg">
      {/* Colored status header bar */}
      <div
        className={cn(
          "flex items-center justify-between px-5 py-2.5 text-sm font-medium text-white",
          open ? "bg-success" : "bg-destructive"
        )}
      >
        <span className="flex items-center gap-2">
          <span
            className="size-2 rounded-full bg-white/80"
            aria-hidden="true"
          />
          {open ? "Open Now" : "Currently Closed"}
        </span>
        {typeof waitMinutes === "number" && (
          <Badge
            variant="secondary"
            className="bg-white/20 text-white text-xs"
          >
            <Clock className="size-3" aria-hidden="true" />
            ~{waitMinutes} min wait
          </Badge>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-4 p-5">
        <h3 className="text-xl font-semibold text-foreground">
          {location.shortName}
        </h3>

        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          {/* Address */}
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <address className="not-italic">
              {location.address}
              <br />
              {location.city}, {location.province} {location.postalCode}
            </address>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Phone
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <a
              href={`tel:${location.phone.replace(/-/g, "")}`}
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              {location.phone}
            </a>
          </div>

          {/* Today's hours */}
          <div className="flex items-center gap-3">
            <Clock
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="font-medium text-foreground">
              {todayHours ? (
                todayHours.isClosed ? (
                  "Today: Closed"
                ) : (
                  <>
                    Today: {formatTime(todayHours.open)} &ndash;{" "}
                    {formatTime(todayHours.close)}
                  </>
                )
              ) : (
                "Hours unavailable"
              )}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-auto flex gap-3 pt-2">
          <Button variant="outline" size="lg" className="flex-1" asChild>
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="size-4" aria-hidden="true" />
              Get Directions
            </a>
          </Button>
          <Button size="lg" className="flex-1" asChild>
            <Link href={`/book?location=${location.slug}`}>Book Here</Link>
          </Button>
        </div>
      </div>

      {/* Hover gradient bottom accent */}
      <div
        className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-accent-warm opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    </div>
  )
}
