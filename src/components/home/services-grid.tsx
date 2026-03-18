import Link from "next/link"
import { SERVICES } from "@/lib/constants"
import { SectionHeading } from "@/components/shared/section-heading"
import { Card, CardContent } from "@/components/ui/card"

export function ServicesGrid() {
  const displayedServices = SERVICES.slice(0, 6)

  return (
    <section className="py-16 md:py-24" aria-labelledby="services-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Our Services"
          subtitle="Comprehensive care for the whole family"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedServices.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
              >
                <Card className="h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
