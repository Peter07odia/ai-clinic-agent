import Link from "next/link"
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react"
import { LOCATIONS } from "@/lib/constants"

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

const HOURS_TABLE = [
  { days: "Mon - Fri", hours: "9:00 AM - 5:00 PM" },
  { days: "Saturday", hours: "10:00 AM - 2:00 PM" },
  { days: "Sunday", hours: "Closed" },
]

export function SiteFooter() {
  return (
    <footer>
      {/* Teal CTA strip */}
      <div className="bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-primary-foreground">
            Have questions? We are here to help.
          </p>
          <a
            href="tel:9054938140"
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/25"
          >
            <Phone className="size-4" aria-hidden="true" />
            Call 905-493-8140
          </a>
        </div>
      </div>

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
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Branding */}
            <div className="flex flex-col gap-5">
              <Link
                href="/"
                className="flex items-center gap-3 transition-opacity hover:opacity-80"
                aria-label="Valley View Medical Centre - Home"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/20">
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
                </div>
                <span className="text-lg font-semibold">
                  Valley View Medical
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-secondary-foreground/70">
                Walk-in clinics and family practice serving Durham Region. No
                appointment needed for walk-in visits. OHIP accepted.
              </p>

              {/* Phone numbers */}
              <div className="flex flex-col gap-2">
                {LOCATIONS.map((location) => (
                  <a
                    key={location.id}
                    href={`tel:${location.phone.replace(/-/g, "")}`}
                    className="flex items-center gap-2 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                  >
                    <Phone
                      className="size-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {location.shortName}: {location.phone}
                    </span>
                  </a>
                ))}
              </div>

              {/* Social placeholder */}
              <div className="flex items-center gap-3 pt-1">
                {["Facebook", "Instagram", "Google"].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="flex size-9 items-center justify-center rounded-full bg-secondary-foreground/10 text-xs font-medium text-secondary-foreground/60 transition-colors hover:bg-primary/20 hover:text-primary"
                    aria-label={`Follow us on ${platform}`}
                  >
                    {platform.charAt(0)}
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
                {LOCATIONS.map((location) => (
                  <li key={location.id}>
                    <a
                      href={location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2.5 text-sm text-secondary-foreground/70 transition-colors hover:text-primary"
                    >
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-primary/60"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="font-medium text-secondary-foreground/90">
                          {location.shortName}
                        </span>
                        <br />
                        {location.address}
                        <br />
                        {location.city}, {location.province}{" "}
                        {location.postalCode}
                        <span className="mt-0.5 flex items-center gap-1 text-xs text-primary/60 opacity-0 transition-opacity group-hover:opacity-100">
                          <ExternalLink className="size-3" aria-hidden="true" />
                          Open in Maps
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Hours */}
            <div className="flex flex-col gap-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">
                Hours
              </h3>
              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-primary/60"
                  aria-hidden="true"
                />
                <table className="w-full text-sm" aria-label="Clinic hours">
                  <tbody>
                    {HOURS_TABLE.map((row) => (
                      <tr key={row.days}>
                        <td className="pb-2.5 pr-4 font-medium text-secondary-foreground/90">
                          {row.days}
                        </td>
                        <td className="pb-2.5 text-right text-secondary-foreground/70">
                          {row.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-secondary-foreground/50">
                Hours may vary by location. Please call to confirm.
              </p>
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
