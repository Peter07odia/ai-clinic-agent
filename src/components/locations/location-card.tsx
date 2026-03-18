import Link from "next/link"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"

import type { ClinicLocation } from "@/lib/constants"
import { isLocationOpen, getTodayHours, formatTime } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface LocationCardProps {
  location: ClinicLocation
  waitMinutes?: number
}

export function LocationCard({ location, waitMinutes }: LocationCardProps) {
  const open = isLocationOpen(location)
  const todayHours = getTodayHours(location)

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xl font-semibold">
            {location.shortName}
          </CardTitle>
          <div className="flex items-center gap-2">
            {typeof waitMinutes === "number" && (
              <Badge variant="secondary" className="text-xs">
                <Clock className="size-3" aria-hidden="true" />
                ~{waitMinutes} min wait
              </Badge>
            )}
            <span
              className="flex items-center gap-1.5 text-sm font-medium"
              aria-label={open ? "Currently open" : "Currently closed"}
            >
              <span
                className={cn(
                  "size-2.5 rounded-full shrink-0",
                  open ? "bg-green-500" : "bg-red-500"
                )}
                aria-hidden="true"
              />
              {open ? "Open" : "Closed"}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
          <address className="not-italic">
            {location.address}
            <br />
            {location.city}, {location.province} {location.postalCode}
          </address>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="size-4 shrink-0" aria-hidden="true" />
          <a
            href={`tel:${location.phone.replace(/-/g, "")}`}
            className="hover:text-primary transition-colors"
          >
            {location.phone}
          </a>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="size-4 shrink-0" aria-hidden="true" />
          {todayHours ? (
            todayHours.isClosed ? (
              <span>Today: Closed</span>
            ) : (
              <span>
                Today: {formatTime(todayHours.open)} &ndash;{" "}
                {formatTime(todayHours.close)}
              </span>
            )
          ) : (
            <span>Hours unavailable</span>
          )}
        </div>
      </CardContent>

      <CardFooter className="gap-3">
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
      </CardFooter>
    </Card>
  )
}
