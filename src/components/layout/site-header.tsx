"use client"

import * as React from "react"
import Link from "next/link"
import {
  Menu,
  ChevronDown,
  Phone,
  MapPin,
  ShieldCheck,
  Calendar,
  Stethoscope,
  ClipboardCheck,
  Syringe,
  FileText,
  Baby,
  FlaskConical,
  Bandage,
  Video,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { NAV_ITEMS } from "@/lib/constants"
import { MobileNav } from "@/components/layout/mobile-nav"

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "Walk-In Care": Stethoscope,
  "Family Practice": ClipboardCheck,
  "Vaccinations & Immunizations": Syringe,
  "Physicals & Medical Exams": FileText,
  Pediatrics: Baby,
  "Lab Work & Diagnostics": FlaskConical,
  "Minor Procedures": Bandage,
  "Virtual Care": Video,
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)
  const closeTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null
  )

  function handleServicesEnter() {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setServicesOpen(true)
  }

  function handleServicesLeave() {
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false)
    }, 200)
  }

  React.useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current)
      }
    }
  }, [])

  const servicesItem = NAV_ITEMS.find((item) => item.label === "Services")
  const otherItems = NAV_ITEMS.filter((item) => item.label !== "Services")

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Bar - hidden on mobile */}
      <div className="hidden bg-secondary text-secondary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <a
            href="tel:9054938140"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            aria-label="Call us at 905-493-8140"
          >
            <Phone className="size-3" aria-hidden="true" />
            <span>Call us: 905-493-8140</span>
          </a>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3" aria-hidden="true" />
              3 Locations in Durham Region
            </span>
            <span
              className="inline-flex items-center gap-1.5"
              aria-label="OHIP Accepted"
            >
              <ShieldCheck className="size-3" aria-hidden="true" />
              OHIP Accepted
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b bg-background/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
            aria-label="Valley View Medical Centre - Home"
          >
            <span
              className="inline-flex size-8 items-center justify-center rounded-lg bg-primary"
              aria-hidden="true"
            >
              <span className="text-base font-bold leading-none text-primary-foreground">
                +
              </span>
            </span>
            <span className="flex items-baseline gap-1">
              <span className="text-xl font-bold tracking-tight text-secondary">
                Valley View
              </span>
              <span className="text-xl font-normal text-primary">Medical</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {/* Services with dropdown */}
            {servicesItem && (
              <div
                onMouseEnter={handleServicesEnter}
                onMouseLeave={handleServicesLeave}
              >
                <Popover open={servicesOpen} onOpenChange={setServicesOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        servicesOpen && "text-primary"
                      )}
                      aria-expanded={servicesOpen}
                    >
                      {servicesItem.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    sideOffset={8}
                    className="w-[480px] p-3"
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                  >
                    <div className="mb-2 px-2">
                      <Link
                        href={servicesItem.href}
                        className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
                        onClick={() => setServicesOpen(false)}
                      >
                        All Services
                      </Link>
                    </div>
                    <div
                      className="mb-2 h-px bg-border"
                      role="separator"
                    />
                    <div className="grid grid-cols-2 gap-0.5">
                      {servicesItem.children?.map((child) => {
                        const Icon = SERVICE_ICONS[child.label]
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                          >
                            {Icon && (
                              <Icon
                                className="size-4 shrink-0 text-primary/70"
                                aria-hidden="true"
                              />
                            )}
                            <span>{child.label}</span>
                          </Link>
                        )
                      })}
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            )}

            {/* Other nav items */}
            {otherItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              size="default"
              className="hidden rounded-full px-5 sm:inline-flex"
            >
              <Link href="/book">
                <Calendar className="size-4" aria-hidden="true" />
                Book Now
              </Link>
            </Button>

            {/* Mobile hamburger */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  )
}
