"use client"

import Link from "next/link"
import { Clock, MapPin } from "lucide-react"

import { LOCATIONS, isLocationOpen } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { WaitTimeBadge } from "@/components/shared/wait-time-badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const MOCK_WAIT_TIMES: Record<string, number> = {
  whitby: 10,
  oshawa: 22,
  courtice: 35,
}

function getWaitColor(minutes: number, isOpen: boolean) {
  if (!isOpen) return { text: "text-muted-foreground", bar: "bg-muted", width: "0%" }
  if (minutes < 15)
    return {
      text: "text-success",
      bar: "bg-success",
      width: `${Math.min((minutes / 60) * 100, 100)}%`,
    }
  if (minutes <= 30)
    return {
      text: "text-warning",
      bar: "bg-warning",
      width: `${Math.min((minutes / 60) * 100, 100)}%`,
    }
  return {
    text: "text-destructive",
    bar: "bg-destructive",
    width: `${Math.min((minutes / 60) * 100, 100)}%`,
  }
}

export function WaitTimeBar() {
  return (
    <section
      className="bg-gradient-to-b from-muted to-background py-10 md:py-14"
      aria-labelledby="wait-time-heading"
    >
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden shadow-lg rounded-2xl border-0">
          {/* Header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-primary px-6 py-3.5">
            <div className="flex items-center gap-2.5">
              <Clock
                className="size-5 text-primary-foreground"
                aria-hidden="true"
              />
              <h2
                id="wait-time-heading"
                className="text-lg font-semibold text-primary-foreground"
              >
                Current Wait Times
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-foreground/60 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary-foreground" />
              </span>
              <span>Updated just now</span>
            </div>
          </div>

          {/* Location grid */}
          <div
            className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0 divide-border"
            role="list"
            aria-label="Wait times by location"
          >
            {LOCATIONS.map((location) => {
              const isOpen = isLocationOpen(location)
              const waitMinutes = MOCK_WAIT_TIMES[location.slug] ?? 0
              const colors = getWaitColor(waitMinutes, isOpen)

              return (
                <div
                  key={location.id}
                  className="flex flex-col items-center gap-4 px-6 py-6"
                  role="listitem"
                >
                  {/* Location info */}
                  <div className="text-center">
                    <p className="text-base font-semibold text-secondary">
                      {location.shortName}
                    </p>
                    <p className="mt-0.5 flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {location.address}
                    </p>
                  </div>

                  {/* Wait time display */}
                  <div className="flex flex-col items-center gap-2">
                    {isOpen ? (
                      <p
                        className={cn(
                          "font-mono text-3xl font-bold tabular-nums",
                          colors.text
                        )}
                        aria-label={`${waitMinutes} minute wait time`}
                      >
                        {waitMinutes}
                        <span className="ml-1 text-base font-medium">min</span>
                      </p>
                    ) : (
                      <p className="text-2xl font-semibold text-muted-foreground">
                        Closed
                      </p>
                    )}

                    {/* Progress bar */}
                    <div
                      className="h-1.5 w-32 overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-valuenow={isOpen ? waitMinutes : 0}
                      aria-valuemin={0}
                      aria-valuemax={60}
                      aria-label={`Wait level indicator for ${location.shortName}`}
                    >
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-700",
                          colors.bar
                        )}
                        style={{ width: colors.width }}
                      />
                    </div>

                    <WaitTimeBadge
                      minutes={waitMinutes}
                      isOpen={isOpen}
                      size="lg"
                    />
                  </div>

                  {/* Book button */}
                  <Button asChild size="sm" className="mt-1 w-full max-w-[200px]">
                    <Link href={`/book?location=${location.slug}`}>
                      Book Here
                    </Link>
                  </Button>
                </div>
              )
            })}
          </div>

          {/* Footer note */}
          <Separator />
          <p className="px-6 py-3 text-center text-xs text-muted-foreground">
            Wait times are estimates and may vary. Walk-ins are seen on a
            first-come, first-served basis.
          </p>
        </Card>
      </div>
    </section>
  )
}
