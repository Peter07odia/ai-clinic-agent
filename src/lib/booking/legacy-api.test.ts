import { describe, expect, it } from "vitest"

import {
  LEGACY_BOOKING_API_ENABLED,
  legacyBookingUnavailableResponse,
} from "./legacy-api"

describe("legacy booking API retirement", () => {
  it("returns a non-cacheable 410 response pointing patients to /book", async () => {
    const response = legacyBookingUnavailableResponse()

    expect(LEGACY_BOOKING_API_ENABLED).toBe(false)
    expect(response.status).toBe(410)
    expect(response.headers.get("cache-control")).toBe("no-store")
    await expect(response.json()).resolves.toMatchObject({
      error: "booking_moved",
      bookingPath: "/book",
    })
  })
})
