"use client"

import * as React from "react"
import Link from "next/link"
import { Calendar, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"
import {
  BOOKING_ENABLED,
  BOOKING_CTA_LABEL,
  DEFAULT_BOOKING_PHONE,
} from "@/lib/constants"

type ButtonProps = React.ComponentProps<typeof Button>

interface BookCtaProps {
  /** Styling passed straight through to the underlying Button. */
  className?: string
  variant?: ButtonProps["variant"]
  size?: ButtonProps["size"]
  /** Label shown when online booking is enabled (e.g. "Book Now"). */
  bookingLabel: string
  /** Label shown when booking is paused. Defaults to "Call to Book". */
  callLabel?: string
  /** Called when the user activates the CTA (e.g. to close a nav sheet). */
  onActivate?: () => void
  /** Hide the leading icon (some compact placements don't want it). */
  hideIcon?: boolean
}

/**
 * Global booking call-to-action.
 *
 * - When BOOKING_ENABLED is true → links to the /book flow.
 * - When BOOKING_ENABLED is false → becomes a "Call to Book" tel: link
 *   using the visitor's preferred clinic number, falling back to
 *   DEFAULT_BOOKING_PHONE.
 *
 * Flipping BOOKING_ENABLED back to true restores the booking flow with
 * no other changes.
 */
export function BookCta({
  className,
  variant,
  size = "lg",
  bookingLabel,
  callLabel = BOOKING_CTA_LABEL,
  onActivate,
  hideIcon = false,
}: BookCtaProps) {
  const { preferredLocation, hasHydrated } = usePreferredLocation()

  if (BOOKING_ENABLED) {
    return (
      <Button asChild size={size} variant={variant} className={className}>
        <Link href="/book" onClick={onActivate}>
          {hideIcon ? null : (
            <Calendar className="size-4" aria-hidden="true" data-icon="inline-start" />
          )}
          {bookingLabel}
        </Link>
      </Button>
    )
  }

  const phone =
    (hasHydrated && preferredLocation?.phone) || DEFAULT_BOOKING_PHONE
  const telHref = `tel:${phone.replace(/[^0-9]/g, "")}`

  return (
    <Button asChild size={size} variant={variant} className={className}>
      <a href={telHref} onClick={onActivate} aria-label={`${callLabel}: ${phone}`}>
        {hideIcon ? null : (
          <Phone className="size-4" aria-hidden="true" data-icon="inline-start" />
        )}
        {callLabel}
      </a>
    </Button>
  )
}
