import { describe, it, expect } from "vitest"
import { bookingRequestSchema } from "./schemas"

const valid = {
  slotId: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  appointmentTypeId: "f6e5d4c3-b2a1-4f8e-9d0c-1b2a3c4d5e6f",
  fullName: "Jane Doe",
  dob: "1990-01-01",
  healthCard: "1234-567-890",
  phone: "705-555-0100",
  email: "jane@example.com",
  reason: "Checkup",
  consent: true,
}

describe("bookingRequestSchema", () => {
  it("accepts a valid request", () => {
    expect(bookingRequestSchema.safeParse(valid).success).toBe(true)
  })
  it("rejects without consent", () => {
    expect(bookingRequestSchema.safeParse({ ...valid, consent: false }).success).toBe(false)
  })
  it("rejects a bad health card format", () => {
    expect(bookingRequestSchema.safeParse({ ...valid, healthCard: "abc" }).success).toBe(false)
  })
})
