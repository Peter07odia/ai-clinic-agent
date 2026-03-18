import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"

export function CtaBanner() {
  return (
    <section
      className="bg-primary py-16 text-primary-foreground"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto flex flex-col items-center gap-6 px-4 text-center">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight md:text-4xl">
          Skip the Wait &mdash; Book Online
        </h2>
        <p className="max-w-md text-lg text-primary-foreground/80">
          Book your appointment in under 2 minutes
        </p>
        <Button
          asChild
          size="lg"
          className="bg-accent-warm text-accent-warm-foreground hover:bg-accent-warm/90"
        >
          <Link href="/book">
            <Calendar className="size-4" aria-hidden="true" data-icon="inline-start" />
            Book Now
          </Link>
        </Button>
      </div>
    </section>
  )
}
