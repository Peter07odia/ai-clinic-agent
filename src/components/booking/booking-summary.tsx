"use client"

import { useState } from "react"
import {
  MapPin,
  Stethoscope,
  CalendarDays,
  Clock,
  ChevronDown,
  Pencil,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { LOCATIONS, SERVICES } from "@/lib/constants"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface BookingSummaryProps {
  locationId: string
  serviceId: string
  preferredDate: string
  timeSlot: string
  currentStep: number
  onEditStep: (step: number) => void
}

function formatSlotTime(time: string): string {
  if (!time) return ""
  const [h, m] = time.split(":").map(Number)
  const period = h >= 12 ? "PM" : "AM"
  const hour12 = h % 12 || 12
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const date = new Date(dateStr + "T00:00:00")
  return date.toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function BookingSummary({
  locationId,
  serviceId,
  preferredDate,
  timeSlot,
  currentStep,
  onEditStep,
}: BookingSummaryProps) {
  const [isOpen, setIsOpen] = useState(false)

  const location = LOCATIONS.find((l) => l.id === locationId)
  const service = SERVICES.find((s) => s.id === serviceId)

  const hasAnySelection = locationId || serviceId || preferredDate || timeSlot
  if (!hasAnySelection) return null

  const summaryItems = [
    {
      step: 0,
      label: "Location",
      icon: MapPin,
      value: location?.shortName ?? null,
      detail: location ? `${location.address}, ${location.city}` : null,
    },
    {
      step: 1,
      label: "Service",
      icon: Stethoscope,
      value: service?.name ?? null,
      detail: null,
    },
    {
      step: 2,
      label: "Date",
      icon: CalendarDays,
      value: preferredDate ? formatDate(preferredDate) : null,
      detail: null,
    },
    {
      step: 2,
      label: "Time",
      icon: Clock,
      value: timeSlot ? formatSlotTime(timeSlot) : null,
      detail: null,
    },
  ]

  const filledItems = summaryItems.filter((item) => item.value)

  const content = (
    <div className="space-y-3">
      {filledItems.map((item) => (
        <div
          key={item.label}
          className="flex items-start justify-between gap-2"
        >
          <div className="flex items-start gap-2 min-w-0">
            <item.icon
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">
                {item.label}
              </p>
              <p className="text-sm font-medium text-foreground truncate">
                {item.value}
              </p>
              {item.detail && (
                <p className="text-xs text-muted-foreground truncate">
                  {item.detail}
                </p>
              )}
            </div>
          </div>
          {item.step < currentStep && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onEditStep(item.step)}
              className="shrink-0 text-xs text-primary"
              aria-label={`Edit ${item.label}`}
            >
              <Pencil className="size-3" aria-hidden="true" />
              Edit
            </Button>
          )}
        </div>
      ))}
    </div>
  )

  return (
    <>
      {/* Desktop: sticky sidebar */}
      <div className="hidden lg:block">
        <div className="sticky top-20">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent>{content}</CardContent>
          </Card>
        </div>
      </div>

      {/* Mobile: collapsible panel */}
      <div className="lg:hidden">
        <div className="rounded-lg border bg-card">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium"
            aria-expanded={isOpen}
          >
            <span>Booking Summary ({filledItems.length} selected)</span>
            <ChevronDown
              className={cn(
                "size-4 text-muted-foreground transition-transform",
                isOpen && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>
          {isOpen && <div className="border-t px-4 py-3">{content}</div>}
        </div>
      </div>
    </>
  )
}
