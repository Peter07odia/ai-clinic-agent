import Link from "next/link"
import { Phone, MapPin, Clock } from "lucide-react"
import { LOCATIONS, NAV_ITEMS } from "@/lib/constants"

const QUICK_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Virtual Care", href: "/virtual-care" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Book Appointment", href: "/book" },
]

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Branding and contact */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
              aria-label="Valley View Medical Centre - Home"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6 text-primary"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="text-lg font-semibold">
                Valley View Medical
              </span>
            </Link>
            <p className="text-sm text-secondary-foreground/70">
              Walk-in clinics and family practice serving Durham Region.
              No appointment needed for walk-in visits. OHIP accepted.
            </p>
            <div className="flex flex-col gap-2">
              {LOCATIONS.map((location) => (
                <a
                  key={location.id}
                  href={`tel:${location.phone.replace(/-/g, "")}`}
                  className="flex items-center gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                >
                  <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {location.shortName}: {location.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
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
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Locations
            </h3>
            <ul className="flex flex-col gap-4">
              {LOCATIONS.map((location) => (
                <li key={location.id}>
                  <a
                    href={location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                  >
                    <MapPin
                      className="mt-0.5 size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-medium text-secondary-foreground">
                        {location.shortName}
                      </span>
                      <br />
                      {location.address}
                      <br />
                      {location.city}, {location.province}{" "}
                      {location.postalCode}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Hours */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Hours
            </h3>
            <div className="flex items-start gap-2 text-sm text-secondary-foreground/70">
              <Clock
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <p>
                  <span className="font-medium text-secondary-foreground">
                    Mon - Fri
                  </span>
                  <br />
                  9:00 AM - 5:00 PM
                </p>
                <p>
                  <span className="font-medium text-secondary-foreground">
                    Saturday
                  </span>
                  <br />
                  10:00 AM - 2:00 PM
                </p>
                <p>
                  <span className="font-medium text-secondary-foreground">
                    Sunday
                  </span>
                  <br />
                  Closed
                </p>
              </div>
            </div>
            <p className="text-xs text-secondary-foreground/50">
              Hours may vary by location. Please call to confirm.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-secondary-foreground/50 sm:flex-row sm:px-6 lg:px-8">
          <p>Valley View Medical Centre &copy; 2026. All rights reserved.</p>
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
    </footer>
  )
}
