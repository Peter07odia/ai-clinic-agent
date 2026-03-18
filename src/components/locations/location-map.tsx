import { MapPin, ExternalLink } from "lucide-react"

import type { ClinicLocation } from "@/lib/constants"

interface LocationMapProps {
  location: ClinicLocation
}

export function LocationMap({ location }: LocationMapProps) {
  return (
    <div className="space-y-3">
      <div
        className="relative flex flex-col items-center justify-center bg-muted rounded-lg aspect-[16/9] min-h-[200px]"
        role="img"
        aria-label={`Map placeholder for ${location.name}`}
      >
        <MapPin
          className="size-10 text-muted-foreground/60 mb-2"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground text-center px-4">
          {location.address}
          <br />
          {location.city}, {location.province} {location.postalCode}
        </p>
      </div>
      <a
        href={location.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4 transition-colors"
      >
        Open in Google Maps
        <ExternalLink className="size-3.5" aria-hidden="true" />
      </a>
    </div>
  )
}
