"use client"

import * as React from "react"
import { MapPin, CheckCircle2, Sparkles } from "lucide-react"

import { LOCATIONS, formatLocationAddress } from "@/lib/constants"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function LocationPickerDialog() {
  const [open, setOpen] = React.useState(false)
  const { preferredLocation, hasHydrated, setPreferredLocation } =
    usePreferredLocation()

  function handleSelect(slug: string, isComingSoon?: boolean) {
    if (isComingSoon) {
      return
    }
    setPreferredLocation(slug)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          className="min-h-13 flex-1 basis-[10rem] rounded-full border-white/28 bg-white/10 px-4 text-sm text-white backdrop-blur-sm hover:bg-white/16 hover:text-white sm:flex-none sm:basis-auto sm:px-6 sm:text-base"
        >
          <MapPin className="size-4" aria-hidden="true" data-icon="inline-start" />
          Choose Location
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Choose your clinic</DialogTitle>
          <DialogDescription>
            Pick a Peterborough location to see the right contact details and
            team across the site.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          {LOCATIONS.map((location) => {
            const isComingSoon = location.isComingSoon
            const isPreferred =
              hasHydrated && preferredLocation?.slug === location.slug

            return (
              <button
                key={location.id}
                type="button"
                disabled={isComingSoon}
                aria-pressed={isPreferred}
                onClick={() => handleSelect(location.slug, isComingSoon)}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-70",
                  isPreferred
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border hover:border-primary/40 hover:bg-muted/60"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                    isPreferred
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary"
                  )}
                  aria-hidden="true"
                >
                  {isComingSoon ? (
                    <Sparkles className="size-4" />
                  ) : isPreferred ? (
                    <CheckCircle2 className="size-4" />
                  ) : (
                    <MapPin className="size-4" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {location.shortName}
                    </span>
                    {isComingSoon ? (
                      <span className="rounded-full bg-accent-warm/15 px-2 py-0.5 text-xs font-medium text-accent-warm">
                        Coming soon
                      </span>
                    ) : isPreferred ? (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                        Selected
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {formatLocationAddress(location)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
