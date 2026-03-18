"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface WaitTimeBadgeProps {
  minutes: number
  isOpen: boolean
}

export function WaitTimeBadge({ minutes, isOpen }: WaitTimeBadgeProps) {
  if (!isOpen) {
    return (
      <Badge
        variant="secondary"
        className="bg-muted text-muted-foreground"
      >
        Closed
      </Badge>
    )
  }

  const variant =
    minutes < 15
      ? { bg: "bg-success/10 text-success", label: "< 15 min" }
      : minutes <= 30
        ? { bg: "bg-warning/10 text-warning", label: "15-30 min" }
        : { bg: "bg-destructive/10 text-destructive", label: "> 30 min" }

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 border-transparent",
        variant.bg
      )}
    >
      <span
        className="size-1.5 animate-pulse rounded-full bg-green-500"
        aria-hidden="true"
      />
      <span className="font-mono font-bold">{variant.label}</span>
    </Badge>
  )
}
