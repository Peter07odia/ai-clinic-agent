import Link from "next/link"
import { ArrowRight } from "lucide-react"

import type { ServiceItem } from "@/lib/constants"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"

interface ServiceCardProps {
  service: ServiceItem
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
      aria-label={`Learn more about ${service.name}`}
    >
      <Card className="relative h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 hover:border-primary/30">
        <CardHeader>
          <div
            className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2"
            aria-hidden="true"
          >
            <Icon className="size-6" />
          </div>
          <CardTitle className="text-xl font-semibold">{service.name}</CardTitle>
          <CardDescription>{service.shortDescription}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 translate-x-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
            Learn more
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </CardContent>
      </Card>
    </Link>
  )
}
