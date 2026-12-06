import { describe, expect, it } from "vitest"

import { BOOKING_ENABLED, LOCATIONS } from "./constants"

describe("Ocean booking links", () => {
  it("maps each clinic to its official Ocean booking page", () => {
    const bookingUrlBySlug = Object.fromEntries(
      LOCATIONS.map((location) => [location.slug, location.bookingUrl])
    )

    expect(BOOKING_ENABLED).toBe(true)
    expect(bookingUrlBySlug["peterborough-pharmacy"]).toBe(
      "https://ocean.cognisantmd.com/online-booking/0fc11d64-70da-4264-acb3-35ad99f7cff5"
    )
    expect(bookingUrlBySlug["lansdowne-mall"]).toBe(
      "https://ocean.cognisantmd.com/online-booking/adb0456d-e954-44d3-b5ba-f3c75e48e345"
    )
  })
})
