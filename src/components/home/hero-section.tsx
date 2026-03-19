import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrustBadges } from "@/components/shared/trust-badges"
import {
  Calendar,
  MapPin,
  Clock,
  Award,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
} from "lucide-react"

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-primary/10 to-transparent pb-24 pt-20 md:pb-32 md:pt-32"
      aria-labelledby="hero-heading"
    >
      {/* Subtle radial glow behind content */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[600px] rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 size-[400px] rounded-full bg-accent-warm/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto flex flex-col items-center gap-12 px-4 lg:flex-row lg:gap-16">
        {/* Left content */}
        <div className="flex flex-1 flex-col gap-6 lg:w-1/2">
          <Badge className="w-fit bg-primary/10 text-primary border-primary/20 px-3.5 py-1">
            Durham Region&apos;s Trusted Walk-In Clinic
          </Badge>

          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl"
          >
            Your Health,{" "}
            <span className="text-primary">Our Priority</span>
          </h1>

          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Walk-in care, family practice &amp; virtual visits across Durham
            Region. No referral needed &mdash; OHIP accepted. Three convenient
            locations ready to serve you and your family.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="gap-2 px-5 text-base">
              <Link href="/book">
                <Calendar className="size-4" aria-hidden="true" data-icon="inline-start" />
                Book Your Visit
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 px-5 text-base">
              <Link href="/locations">
                <MapPin className="size-4" aria-hidden="true" data-icon="inline-start" />
                Find a Location
              </Link>
            </Button>
          </div>

          <div className="pt-2">
            <TrustBadges />
          </div>
        </div>

        {/* Right visual composition */}
        <div
          className="relative hidden flex-1 items-center justify-center lg:flex lg:w-1/2"
          aria-hidden="true"
        >
          <div className="relative h-[420px] w-[420px]">
            {/* Large teal gradient backdrop blob */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/15 via-primary/8 to-accent-warm/10" />
            <div className="absolute inset-3 rounded-2xl bg-gradient-to-tr from-primary/5 to-transparent" />

            {/* Floating stat card: 3 Locations */}
            <div
              className="absolute -left-6 top-12 flex items-center gap-3 rounded-xl border-l-4 border-l-primary bg-card px-4 py-3 shadow-lg backdrop-blur-sm"
              style={{
                transform: "rotate(-3deg)",
                animation: "hero-float 6s ease-in-out infinite",
              }}
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">3 Locations</p>
                <p className="text-xs text-muted-foreground">Across Durham Region</p>
              </div>
            </div>

            {/* Floating stat card: Same-Day Care */}
            <div
              className="absolute -right-8 top-1/3 flex items-center gap-3 rounded-xl border-l-4 border-l-accent-warm bg-card px-4 py-3 shadow-lg backdrop-blur-sm"
              style={{
                transform: "rotate(2deg)",
                animation: "hero-float 6s ease-in-out 1s infinite",
              }}
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent-warm/10">
                <Clock className="size-5 text-accent-warm" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">Same-Day Care</p>
                <p className="text-xs text-muted-foreground">No appointment needed</p>
              </div>
            </div>

            {/* Floating stat card: 15+ Years */}
            <div
              className="absolute -left-2 bottom-16 flex items-center gap-3 rounded-xl border-l-4 border-l-success bg-card px-4 py-3 shadow-lg backdrop-blur-sm"
              style={{
                transform: "rotate(1deg)",
                animation: "hero-float 6s ease-in-out 2s infinite",
              }}
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-success/10">
                <Award className="size-5 text-success" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">15+ Years</p>
                <p className="text-xs text-muted-foreground">Serving our community</p>
              </div>
            </div>

            {/* Decorative floating medical icons */}
            <div
              className="absolute right-8 top-4 rounded-full bg-primary/8 p-2.5"
              style={{ animation: "hero-float 8s ease-in-out 0.5s infinite" }}
            >
              <Stethoscope className="size-5 text-primary/40" />
            </div>
            <div
              className="absolute bottom-8 right-16 rounded-full bg-primary/8 p-2.5"
              style={{ animation: "hero-float 7s ease-in-out 1.5s infinite" }}
            >
              <HeartPulse className="size-5 text-primary/40" />
            </div>
            <div
              className="absolute bottom-32 right-4 rounded-full bg-primary/8 p-2"
              style={{ animation: "hero-float 9s ease-in-out 3s infinite" }}
            >
              <ShieldCheck className="size-4 text-primary/30" />
            </div>
          </div>
        </div>

        {/* Mobile-only simplified stats row */}
        <div className="flex w-full flex-wrap justify-center gap-4 lg:hidden">
          {[
            { icon: MapPin, label: "3 Locations", color: "text-primary", bg: "bg-primary/10" },
            { icon: Clock, label: "Same-Day Care", color: "text-accent-warm", bg: "bg-accent-warm/10" },
            { icon: Award, label: "15+ Years", color: "text-success", bg: "bg-success/10" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2.5 rounded-xl bg-card px-4 py-2.5 shadow-sm"
            >
              <div className={`flex size-8 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`size-4 ${stat.color}`} />
              </div>
              <span className="text-sm font-semibold text-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Curved wave divider */}
      <div className="absolute bottom-0 left-0 w-full leading-none">
        <svg
          className="block w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
            className="fill-background"
          />
        </svg>
      </div>

      {/* Float animation keyframes */}
      <style>{`
        @keyframes hero-float {
          0%, 100% { transform: translateY(0) rotate(var(--tw-rotate, 0deg)); }
          50% { transform: translateY(-8px) rotate(var(--tw-rotate, 0deg)); }
        }
      `}</style>
    </section>
  )
}
