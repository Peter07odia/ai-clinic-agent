"use client"

import Link from "next/link"
import { Phone, ChevronRight, Calendar, MapPin, Mail, Pill } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteLogo } from "@/components/layout/site-logo"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { formatLocationAddress, NAV_ITEMS } from "@/lib/constants"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const { preferredLocation } = usePreferredLocation()

  function closeNav() {
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-80 overflow-y-auto p-0">
        {/* Header with logo */}
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle>
            <Link
              href="/"
              onClick={closeNav}
              className="flex items-center"
              aria-label="Valley View Medical Centre - Home"
            >
              <SiteLogo className="h-12" sizes="48px" />
            </Link>
          </SheetTitle>
        </SheetHeader>

        {/* Info pill */}
        <div className="px-5 pt-4 pb-1">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
            {preferredLocation
              ? `Preferred Clinic: ${preferredLocation.shortName}`
              : "Walk-ins Welcome • Choose Your Clinic"}
          </div>
        </div>

        {/* Navigation links */}
        <nav aria-label="Mobile navigation" className="flex flex-col px-5 pt-2">
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                onClick={closeNav}
                className="flex items-center justify-between border-b border-muted py-3 text-base font-medium text-foreground transition-colors hover:text-primary"
              >
                <span>{item.label}</span>
                <ChevronRight
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>

              {item.children && item.children.length > 0 && (
                <div className="border-b border-muted py-1">
                  <div className="ml-1 border-l-2 border-primary pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeNav}
                        className="flex items-center justify-between py-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        <span>{child.label}</span>
                        <ChevronRight
                          className="size-3.5 text-muted-foreground/50"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer area */}
        <SheetFooter className="mt-auto border-t border-border px-5 pb-6 pt-5">
          <div className="flex flex-col gap-4">
            {preferredLocation ? (
              <div className="rounded-2xl border border-primary/10 bg-primary/5 p-4 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">
                  {preferredLocation.shortName}
                </p>
                <p className="mt-2 flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {formatLocationAddress(preferredLocation)}
                  </span>
                </p>
                {preferredLocation.phone ? (
                  <p className="mt-2 flex items-center gap-2">
                    <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{preferredLocation.phone}</span>
                  </p>
                ) : null}
                {preferredLocation.email ? (
                  <p className="mt-2 flex items-center gap-2">
                    <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{preferredLocation.email}</span>
                  </p>
                ) : null}
                {preferredLocation.pharmacyName ? (
                  <p className="mt-2 flex items-center gap-2">
                    <Pill className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{preferredLocation.pharmacyName}</span>
                  </p>
                ) : null}
              </div>
            ) : null}

            <Button asChild size="lg" className="w-full rounded-full">
              <Link href="/book" onClick={closeNav}>
                <Calendar className="size-4" aria-hidden="true" />
                Book Now
              </Link>
            </Button>

            <a
              href={
                preferredLocation?.phone
                  ? `tel:${preferredLocation.phone.replace(/-/g, "")}`
                  : "/contact"
              }
              className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              aria-label={
                preferredLocation?.phone
                  ? `Call ${preferredLocation.shortName} at ${preferredLocation.phone}`
                  : "View clinic contact information"
              }
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>
                {preferredLocation?.phone
                  ? `Call: ${preferredLocation.phone}`
                  : "View clinic contacts"}
              </span>
            </a>

            <p className="text-center text-xs text-muted-foreground">
              {preferredLocation
                ? `${preferredLocation.shortName} selected`
                : "2 Peterborough clinics"}
            </p>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
