"use client"

import { MapPin, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { LOCATIONS } from "@/lib/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LocationStepProps {
  selectedLocation: string
  onSelect: (locationId: string) => void
}

export function LocationStep({ selectedLocation, onSelect }: LocationStepProps) {
  const bookableLocations = LOCATIONS.filter((location) => !location.isComingSoon)

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Choose a Location
        </h2>
        <p className="text-sm text-muted-foreground">
          Select the clinic location most convenient for you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bookableLocations.map((location) => {
          const isSelected = selectedLocation === location.id

          return (
            <button
              key={location.id}
              type="button"
              onClick={() => onSelect(location.id)}
              className="text-left"
              aria-pressed={isSelected}
            >
              <Card
                className={cn(
                  "h-full cursor-pointer transition-all hover:ring-2 hover:ring-primary/50",
                  isSelected && "ring-2 ring-primary bg-primary/5"
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin
                      className={cn(
                        "size-4 shrink-0",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    {location.shortName}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {location.address}
                    <br />
                    {location.city}, {location.province} {location.postalCode}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                    {location.phone}
                  </p>
                </CardContent>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}
