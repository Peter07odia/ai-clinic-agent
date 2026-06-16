import type { Metadata } from "next"
import { Suspense } from "react"

import { LocationTeamSection } from "@/components/team/location-team-section"

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the management, administrative staff, and confirmed physician team for Valleyview Medical Centre's two Peterborough clinics.",
}

export default function TeamPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <LocationTeamSection />
      </Suspense>
    </main>
  )
}
