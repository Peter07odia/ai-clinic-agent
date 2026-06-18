import { z } from "zod"

export const bookingRequestSchema = z.object({
  slotId: z.string().uuid(),
  appointmentTypeId: z.string().uuid(),
  fullName: z.string().min(1).max(120),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "DOB must be YYYY-MM-DD"),
  healthCard: z.string().regex(/^\d{4}-\d{3}-\d{3}$/, "Health card format: 1234-567-890"),
  phone: z.string().min(10).max(20),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().max(300).optional(),
  reason: z.string().max(1000).optional(),
  consent: z.literal(true, { message: "Consent is required" }),
})
export type BookingRequest = z.infer<typeof bookingRequestSchema>

export const holdSchema = z.object({ slotId: z.string().uuid() })

export const staffDecisionSchema = z.object({
  decision: z.enum(["confirmed", "declined"]),
  cancelReason: z.string().max(500).optional(),
})

export const apptStateSchema = z.object({
  state: z.enum(["arrived", "no_show", "completed"]),
})
