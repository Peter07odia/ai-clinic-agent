"use client"

import Link from "next/link"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { NAV_ITEMS, LOCATIONS } from "@/lib/constants"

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
      <SheetContent side="right" className="w-80 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>
            <Link
              href="/"
              onClick={closeNav}
              className="flex items-center gap-2 text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="font-semibold">Valley View Medical</span>
            </Link>
          </SheetTitle>
        </SheetHeader>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4">
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                onClick={closeNav}
                className="flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                {item.label}
              </Link>

              {item.children && item.children.length > 0 && (
                <div className="ml-4 flex flex-col gap-0.5 border-l border-border pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={closeNav}
                      className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <SheetFooter className="border-t border-border">
          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/book" onClick={closeNav}>
                Book Now
              </Link>
            </Button>

            <div className="flex flex-col gap-1.5">
              {LOCATIONS.map((location) => (
                <a
                  key={location.id}
                  href={`tel:${location.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone className="size-3" aria-hidden="true" />
                  <span>
                    {location.shortName}: {location.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
