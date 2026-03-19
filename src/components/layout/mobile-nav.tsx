"use client"

import Link from "next/link"
import { Phone, ChevronRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { NAV_ITEMS } from "@/lib/constants"

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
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
              className="flex items-center gap-2.5"
              aria-label="Valley View Medical Centre - Home"
            >
              <span
                className="inline-flex size-7 items-center justify-center rounded-md bg-primary"
                aria-hidden="true"
              >
                <span className="text-sm font-bold leading-none text-primary-foreground">
                  +
                </span>
              </span>
              <span className="flex items-baseline gap-1">
                <span className="text-lg font-bold tracking-tight text-secondary">
                  Valley View
                </span>
                <span className="text-lg font-normal text-primary">
                  Medical
                </span>
              </span>
            </Link>
          </SheetTitle>
        </SheetHeader>

        {/* Info pill */}
        <div className="px-5 pt-4 pb-1">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
            Walk-ins Welcome &bull; OHIP Accepted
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
            <Button asChild size="lg" className="w-full rounded-full">
              <Link href="/book" onClick={closeNav}>
                <Calendar className="size-4" aria-hidden="true" />
                Book Now
              </Link>
            </Button>

            <a
              href="tel:9054938140"
              className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              aria-label="Call 905-493-8140"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>Call: 905-493-8140</span>
            </a>

            <p className="text-center text-xs text-muted-foreground">
              3 Locations &bull; Mon&ndash;Sat
            </p>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
