"use client"

import { cn } from "@/lib/utils"
import { SERVICES } from "@/lib/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ServiceStepProps {
  selectedService: string
  onSelect: (serviceId: string) => void
}

export function ServiceStep({ selectedService, onSelect }: ServiceStepProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Select a Service
        </h2>
        <p className="text-sm text-muted-foreground">
          Choose the type of appointment you need.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const isSelected = selectedService === service.id
          const Icon = service.icon

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelect(service.id)}
              className="text-left"
              aria-pressed={isSelected}
            >
              <Card
                className={cn(
                  "h-full cursor-pointer transition-all hover:ring-2 hover:ring-primary/50",
                  isSelected && "ring-2 ring-primary bg-primary/5"
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon
                      className={cn(
                        "size-5 shrink-0",
                        isSelected ? "text-primary" : "text-muted-foreground"
                      )}
                      aria-hidden="true"
                    />
                    {service.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </CardContent>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}
