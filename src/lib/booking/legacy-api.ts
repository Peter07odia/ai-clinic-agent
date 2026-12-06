import { NextResponse } from "next/server"

// Production uses location-specific Ocean booking pages. The custom flow can
// be enabled only in a local development environment for demonstrations.
export const LEGACY_BOOKING_API_ENABLED: boolean =
  process.env.NODE_ENV === "development" &&
  process.env.LOCAL_DEMO_BOOKING_ENABLED === "true"

export function legacyBookingUnavailableResponse() {
  return NextResponse.json(
    {
      error: "booking_moved",
      message: "Online booking is now available through Ocean.",
      bookingPath: "/book",
    },
    {
      status: 410,
      headers: { "Cache-Control": "no-store" },
    }
  )
}
