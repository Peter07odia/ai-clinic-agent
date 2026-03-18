"use client"

import Link from "next/link"
import { LOCATIONS, isLocationOpen } from "@/lib/constants"
import { WaitTimeBadge } from "@/components/shared/wait-time-badge"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

const MOCK_WAIT_TIMES: Record<string, number> = {
  whitby: 10,
  oshawa: 22,
  courtice: 35,
}

export function WaitTimeBar() {
  return (
    <section
      className="py-8"
      aria-labelledby="wait-time-heading"
    >
      <div className="container mx-auto px-4">
        <div className="rounded-xl bg-muted p-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="size-5 text-muted-foreground" aria-hidden="true" />
            <h2 id="wait-time-heading" className="text-lg font-semibold">
              Current Wait Times
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LOCATIONS.map((location) => {
              const isOpen = isLocationOpen(location)
              const waitMinutes = MOCK_WAIT_TIMES[location.slug] ?? 0

              return (
                <div
                  key={location.id}
                  className="flex items-center justify-between rounded-lg bg-background p-4 shadow-sm"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="font-medium">{location.shortName}</span>
                    <WaitTimeBadge minutes={waitMinutes} isOpen={isOpen} />
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/book?location=${location.slug}`}>
                      Book Here
                    </Link>
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
