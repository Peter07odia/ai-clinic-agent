"use client"

import * as React from "react"
import Link from "next/link"
import {
  Menu,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
  Navigation,
  Stethoscope,
  ClipboardCheck,
  Syringe,
  FileText,
  Mail,
  Pill,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useScrolled } from "@/hooks/use-scrolled"
import { Button } from "@/components/ui/button"
import { SiteLogo } from "@/components/layout/site-logo"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  NAV_ITEMS,
  LOCATIONS,
  formatLocationAddress,
  formatTime,
  getGoogleMapsDirectionsUrl,
  getTodayHours,
  hasPublishedHours,
  isLocationOpen,
} from "@/lib/constants"
import { MobileNav } from "@/components/layout/mobile-nav"
import { BookCta } from "@/components/booking/book-cta"
import { usePreferredLocation } from "@/components/providers/preferred-location-provider"

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "Walk-In Care": Stethoscope,
  "Family Practice": ClipboardCheck,
  "Vaccinations & Immunizations": Syringe,
  "Physicals & Medical Exams": FileText,
}

const LOCATION_PROMPT_SESSION_KEY = "vvm-location-prompt-shown-session"

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [servicesOpen, setServicesOpen] = React.useState(false)
  const [openNavMenuHref, setOpenNavMenuHref] = React.useState<string | null>(
    null
  )
  const [locationsOpen, setLocationsOpen] = React.useState(false)
  const scrolled = useScrolled(24)
  const { preferredLocation, hasHydrated, setPreferredLocation } =
    usePreferredLocation()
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

  React.useEffect(() => {
    if (!hasHydrated || preferredLocation) {
      return
    }

    if (!window.matchMedia("(min-width: 768px)").matches) {
      return
    }

    if (window.sessionStorage.getItem(LOCATION_PROMPT_SESSION_KEY)) {
      return
    }

    window.sessionStorage.setItem(LOCATION_PROMPT_SESSION_KEY, "true")
    setLocationsOpen(true)
  }, [hasHydrated, preferredLocation])

  function handlePreferredLocationSelect(slug: string, closeAfterSelect = true) {
    const location = LOCATIONS.find((item) => item.slug === slug)
    if (!location || location.isComingSoon) {
      return
    }

    setPreferredLocation(slug)
    if (closeAfterSelect) {
      setLocationsOpen(false)
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[border-color,box-shadow] duration-300 ease-out",
        scrolled
          ? "border-black/8 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)]"
          : "border-transparent shadow-none"
      )}
    >
      {/* Top Info Bar - hidden on mobile */}
      <div className="hidden bg-secondary text-secondary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="w-full">
            <Popover open={locationsOpen} onOpenChange={setLocationsOpen}>
              <div
                className={cn(
                  "grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-left transition-colors hover:border-white/20 hover:bg-white/[0.06]",
                  locationsOpen && "border-primary/30 bg-white/[0.07]"
                )}
              >
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex shrink-0 items-center gap-1.5 justify-self-start rounded-full px-1 py-1 font-medium text-secondary-foreground/80 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    aria-expanded={locationsOpen}
                    aria-label="Open location selector"
                  >
                    <MapPin className="size-3" aria-hidden="true" />
                    Choose Location
                    <ChevronDown
                      className={cn(
                        "size-3 -rotate-90 text-secondary-foreground/70 transition-transform duration-200",
                        locationsOpen && "translate-x-0.5"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </PopoverTrigger>
                <div className="col-start-2 flex min-w-0 items-center justify-center gap-1.5 overflow-x-auto">
                  {LOCATIONS.map((location) => {
                    const isPreferred =
                      preferredLocation?.slug === location.slug
                    const isComingSoon = location.isComingSoon

                    return (
                      <button
                        key={location.id}
                        type="button"
                        disabled={isComingSoon}
                        aria-pressed={isPreferred}
                        aria-label={
                          isComingSoon
                            ? `${location.shortName} coming soon`
                            : `Use ${location.shortName} as preferred clinic`
                        }
                        onClick={() => handlePreferredLocationSelect(location.slug)}
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed",
                          isPreferred &&
                            "border-primary bg-primary text-primary-foreground shadow-sm",
                          !isPreferred &&
                            !isComingSoon &&
                            "border-white/12 bg-white/[0.06] text-secondary-foreground/72 hover:border-white/25 hover:bg-white/[0.1] hover:text-secondary-foreground",
                          isComingSoon &&
                            "border-accent-warm/35 bg-accent-warm/12 text-accent-warm"
                        )}
                      >
                        {isPreferred ? (
                          <CheckCircle2 className="size-3" aria-hidden="true" />
                        ) : isComingSoon ? (
                          <Sparkles className="size-3" aria-hidden="true" />
                        ) : (
                          <span
                            className="size-1.5 rounded-full bg-current opacity-60"
                            aria-hidden="true"
                          />
                        )}
                        {location.name}
                        {isComingSoon ? " Soon" : ""}
                      </button>
                    )
                  })}
                </div>
              </div>
              <PopoverContent
                align="start"
                side="bottom"
                sideOffset={12}
                className="w-[min(96vw,78rem)] rounded-[30px] border border-white/16 bg-white/12 p-4 text-foreground shadow-[0_28px_90px_-36px_rgba(15,23,42,0.34)] backdrop-blur-3xl supports-[backdrop-filter]:bg-white/8 md:p-5"
              >
                <div className="mb-5 flex items-center justify-between gap-4 px-1">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/75">
                      Valleyview Medical Centre
                    </p>
                    <p className="mt-1 text-lg font-semibold tracking-tight text-secondary">
                      Find Us Near You
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {preferredLocation
                        ? `Using ${preferredLocation.shortName} as your preferred clinic.`
                        : "Choose your preferred clinic to use the right local contact details across the site."}
                    </p>
                  </div>
                  <Link
                    href="/locations"
                    className="text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                    onClick={() => setLocationsOpen(false)}
                  >
                    View all locations
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {LOCATIONS.map((location) => {
                    const isOpen = isLocationOpen(location)
                    const todayHours = getTodayHours(location)
                    const isPreferred = preferredLocation?.slug === location.slug
                    const isComingSoon = location.isComingSoon
                    const hoursPublished = hasPublishedHours(location)

                    return (
                      <div
                        key={location.id}
                        role={isComingSoon ? undefined : "button"}
                        tabIndex={isComingSoon ? undefined : 0}
                        aria-pressed={isComingSoon ? undefined : isPreferred}
                        aria-label={
                          isComingSoon
                            ? `${location.shortName} coming soon`
                            : `Select ${location.shortName} as preferred clinic`
                        }
                        onClick={() =>
                          handlePreferredLocationSelect(location.slug, false)
                        }
                        onKeyDown={(event) => {
                          if (
                            isComingSoon ||
                            (event.key !== "Enter" && event.key !== " ")
                          ) {
                            return
                          }

                          event.preventDefault()
                          handlePreferredLocationSelect(location.slug, false)
                        }}
                        className={cn(
                          "overflow-hidden rounded-[26px] border bg-white/72 shadow-[0_22px_55px_-34px_rgba(28,46,74,0.5)] ring-1 backdrop-blur-xl transition-all duration-200",
                          !isComingSoon &&
                            "cursor-pointer hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white/86 hover:shadow-[0_30px_70px_-36px_rgba(28,46,74,0.58)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45",
                          isComingSoon &&
                            "cursor-not-allowed border-white/45 opacity-85 ring-black/5",
                          !isPreferred &&
                            !isComingSoon &&
                            "border-white/65 ring-black/5",
                          isPreferred &&
                            "border-primary/70 bg-primary/10 shadow-[0_30px_80px_-34px_rgba(36,138,126,0.62)] ring-2 ring-primary/35"
                        )}
                      >
                        <div
                          className={cn(
                            "flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white",
                            isComingSoon
                              ? "bg-accent-warm"
                              : hoursPublished && isOpen
                              ? "bg-success"
                              : "bg-primary"
                          )}
                        >
                          {isComingSoon ? (
                            <Sparkles className="size-4" aria-hidden="true" />
                          ) : (
                            <span
                              className="size-2 rounded-full bg-white/85"
                              aria-hidden="true"
                            />
                          )}
                          {isComingSoon
                            ? "Coming Soon"
                            : hoursPublished && isOpen
                              ? "Open Now"
                              : "Contact Clinic"}
                        </div>

                        <div className="flex flex-col gap-4 p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-[2rem] font-semibold tracking-tight text-secondary">
                              {location.name}
                            </h3>
                            {isPreferred ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
                                <CheckCircle2
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                                Selected
                              </span>
                            ) : null}
                          </div>

                          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                            <div className="flex items-start gap-3">
                              <MapPin
                                className="mt-0.5 size-4 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                              <span>
                                {formatLocationAddress(location)}
                              </span>
                            </div>

                            {location.phone ? (
                              <div className="flex items-center gap-3">
                                <Phone
                                  className="size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                                <a
                                  href={`tel:${location.phone.replace(/-/g, "")}`}
                                  onClick={(event) => event.stopPropagation()}
                                  className="font-semibold text-foreground transition-colors hover:text-primary"
                                >
                                  {location.phone}
                                </a>
                              </div>
                            ) : null}

                            {location.email ? (
                              <div className="flex items-center gap-3">
                                <Mail
                                  className="size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                                <a
                                  href={`mailto:${location.email}`}
                                  onClick={(event) => event.stopPropagation()}
                                  className="truncate text-foreground transition-colors hover:text-primary"
                                >
                                  {location.email}
                                </a>
                              </div>
                            ) : null}

                            {location.pharmacyName ? (
                              <div className="flex items-start gap-3">
                                <Pill
                                  className="mt-0.5 size-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                                <Link
                                  href={`/locations/${location.slug}#pharmacy`}
                                  onClick={(event) => {
                                    event.stopPropagation()
                                    setLocationsOpen(false)
                                  }}
                                  className="text-foreground transition-colors hover:text-primary"
                                >
                                  {location.pharmacyName}
                                </Link>
                              </div>
                            ) : null}

                            <div className="flex items-center gap-3">
                              <Clock
                                className="size-4 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                              <span className="font-medium text-foreground">
                                {isComingSoon
                                  ? "Opening details coming soon"
                                  : !hoursPublished
                                  ? "Call clinic for hours"
                                  : todayHours && !todayHours.isClosed
                                  ? `Today: ${formatTime(todayHours.open)} - ${formatTime(todayHours.close)}`
                                  : "Contact clinic for hours"}
                              </span>
                            </div>
                            {isComingSoon && location.comingSoonMessage ? (
                              <p className="rounded-lg bg-primary/5 px-3 py-2 text-xs leading-relaxed text-foreground">
                                {location.comingSoonMessage}
                              </p>
                            ) : null}
                          </div>

                          <div className="mt-auto space-y-3 pt-2">
                            {isComingSoon ? (
                              <Button size="sm" className="w-full" disabled>
                                Booking Opens Soon
                              </Button>
                            ) : (
                              <div className="flex gap-3">
                                <Button
                                  asChild
                                  variant="outline"
                                  size="sm"
                                  className="flex-1 border-primary/15 bg-white/78 backdrop-blur-sm hover:bg-white"
                                >
                                  <a
                                    href={getGoogleMapsDirectionsUrl(location)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(event) => event.stopPropagation()}
                                  >
                                    <Navigation className="size-3.5" aria-hidden="true" />
                                    Directions
                                  </a>
                                </Button>
                                {location.bookingUrl ? (
                                  <Button asChild size="sm" className="flex-1">
                                    <a
                                      href={location.bookingUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Book at ${location.shortName} through Ocean (opens in a new tab)`}
                                      onClick={(event) => {
                                        event.stopPropagation()
                                        handlePreferredLocationSelect(location.slug)
                                      }}
                                    >
                                      Book Here
                                    </a>
                                  </Button>
                                ) : location.phone ? (
                                  <Button asChild size="sm" className="flex-1">
                                    <a
                                      href={`tel:${location.phone.replace(/-/g, "")}`}
                                      onClick={(event) => {
                                        event.stopPropagation()
                                        handlePreferredLocationSelect(location.slug)
                                      }}
                                    >
                                      Call
                                    </a>
                                  </Button>
                                ) : null}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b bg-background/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-80"
            aria-label="Valley View Medical Centre - Home"
          >
            <SiteLogo className="h-11 sm:h-12" sizes="(max-width: 640px) 44px, 48px" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isOpen = openNavMenuHref === item.href

              if (item.label === "Services" && item.children?.length) {
                return (
                  <div
                    key={item.href}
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
                          {item.label}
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
                            href={item.href}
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
                          {item.children.map((child) => {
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
                )
              }

              if (item.children?.length) {
                return (
                  <Popover
                    key={item.href}
                    open={isOpen}
                    onOpenChange={(open) =>
                      setOpenNavMenuHref(open ? item.href : null)
                    }
                  >
                    <div
                      onMouseEnter={() => setOpenNavMenuHref(item.href)}
                      onMouseLeave={() => setOpenNavMenuHref(null)}
                    >
                      <PopoverTrigger asChild>
                        <button
                          type="button"
                          className={cn(
                            "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isOpen && "text-primary"
                          )}
                          aria-expanded={isOpen}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "size-3.5 transition-transform duration-200",
                              isOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </PopoverTrigger>
                      <PopoverContent
                        align="start"
                        sideOffset={8}
                        className="w-56 p-2"
                        onMouseEnter={() => setOpenNavMenuHref(item.href)}
                        onMouseLeave={() => setOpenNavMenuHref(null)}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpenNavMenuHref(null)}
                          className="block rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
                        >
                          About Valleyview
                        </Link>
                        <div className="my-1 h-px bg-border" role="separator" />
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenNavMenuHref(null)}
                            className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </PopoverContent>
                    </div>
                  </Popover>
                )
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <BookCta
              bookingLabel="Book Now"
              size="default"
              className="hidden rounded-full px-5 sm:inline-flex"
            />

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
