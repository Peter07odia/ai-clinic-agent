import Image from "next/image"
import Link from "next/link"
import { ExternalLink, MapPin, Sparkles } from "lucide-react"
import {
  formatLocationAddress,
  getGoogleMapsDirectionsUrl,
  LOCATIONS,
  SOCIAL_LINKS,
  BOOKING_ENABLED,
  BOOKING_CTA_LABEL,
  DEFAULT_BOOKING_PHONE,
} from "@/lib/constants"
import { SiteLogo } from "@/components/layout/site-logo"

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Our Team", href: "/team" },
  { label: "Contact", href: "/contact" },
  BOOKING_ENABLED
    ? { label: "Book Appointment", href: "/book" }
    : {
        label: BOOKING_CTA_LABEL,
        href: `tel:${DEFAULT_BOOKING_PHONE.replace(/[^0-9]/g, "")}`,
      },
]

export function SiteFooter() {
  return (
    <footer>
      {/* Main footer content */}
      <div className="relative overflow-hidden bg-gradient-to-b from-secondary to-secondary/95 text-secondary-foreground">
        {/* Subtle dot pattern background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {/* Column 1: Branding */}
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                className="flex items-center transition-opacity hover:opacity-80"
                aria-label="Valley View Medical Centre - Home"
              >
                <SiteLogo className="h-14" sizes="56px" />
              </Link>
              <p className="text-sm leading-relaxed text-secondary-foreground/70">
                Walk-in clinic and family practice care at two Peterborough
                locations. OHIP accepted, with shared management and local
                clinic contact details.
              </p>

              <div className="flex items-center gap-3 pt-1">
                {SOCIAL_LINKS.map((platform) => (
                  <a
                    key={platform.label}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-10 items-center justify-center rounded-full bg-white/92 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.8)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
                    aria-label={`Follow us on ${platform.label}`}
                  >
                    <Image
                      src={platform.iconSrc}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">
                Quick Links
              </h3>
              <nav aria-label="Footer navigation">
                <ul className="flex flex-col gap-2.5">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Column 3: Locations */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">
                Locations
              </h3>
              <ul className="flex flex-col gap-4">
                {LOCATIONS.map((location) => {
                  const content = (
                    <>
                      {location.isComingSoon ? (
                        <Sparkles
                          className="mt-0.5 size-4 shrink-0 text-accent-warm"
                          aria-hidden="true"
                        />
                      ) : (
                        <MapPin
                          className="mt-0.5 size-4 shrink-0 text-primary/60"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        <span className="font-medium text-secondary-foreground/90">
                          {location.name}
                        </span>
                        <br />
                        {formatLocationAddress(location)}
                        <span className="mt-0.5 flex items-center gap-1 text-xs text-primary/60 opacity-0 transition-opacity group-hover:opacity-100">
                          <ExternalLink className="size-3" aria-hidden="true" />
                          Open in Maps
                        </span>
                      </span>
                    </>
                  )

                  return (
                    <li key={location.id}>
                      {location.isComingSoon ? (
                        <div className="flex items-start gap-2.5 text-sm text-secondary-foreground/70">
                          {content}
                        </div>
                      ) : (
                        <a
                          href={getGoogleMapsDirectionsUrl(location)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-2.5 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                        >
                          {content}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-secondary-foreground/50 sm:flex-row sm:px-6 lg:px-8">
            <p>
              Valley View Medical Centre &copy; {new Date().getFullYear()}. All
              rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="transition-colors hover:text-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="transition-colors hover:text-primary"
              >
                Terms of Service
              </Link>
              <Link
                href="/accessibility"
                className="transition-colors hover:text-primary"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
