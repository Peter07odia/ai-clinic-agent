import { TRUST_BADGES } from "@/lib/constants"
import {
  ShieldCheck,
  Clock,
  MapPin,
  Users,
  DoorOpen,
  type LucideIcon,
} from "lucide-react"

const BADGE_ICONS: Record<(typeof TRUST_BADGES)[number], LucideIcon> = {
  "Walk-ins Welcome": DoorOpen,
  "OHIP Accepted": ShieldCheck,
  "Same-Day Care": Clock,
  "3 Locations": MapPin,
  "Family Friendly": Users,
}

export function TrustBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      {TRUST_BADGES.map((badge) => {
        const Icon = BADGE_ICONS[badge]
        return (
          <span
            key={badge}
            className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground"
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {badge}
          </span>
        )
      })}
    </div>
  )
}
