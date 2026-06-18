import { NextResponse } from "next/server"
import { getServiceClient } from "@/lib/supabase/service"
import { getStaffProfile } from "@/lib/booking/staff"
import { apptStateSchema } from "@/lib/booking/schemas"

// PATCH /api/staff/appointments/:id  { state: "arrived"|"no_show"|"completed" }
// Updates a confirmed appointment's day-of state. "arrived" maps to confirmed
// (kept as-is); no_show/completed are terminal states in the machine.
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await getStaffProfile()
  if (!profile) return NextResponse.json({ error: "unauthorized" }, { status: 401 })

  const { id } = await params
  const body = await req.json().catch(() => null)
  const parsed = apptStateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })

  const sb = getServiceClient()
  // "arrived" is a desk concept; persist it as a status only for no_show/completed.
  // We record arrived as a note but keep status confirmed so it stays in Today.
  if (parsed.data.state === "arrived") {
    const { error } = await sb
      .from("bookings")
      .update({ notes_internal: "arrived" })
      .eq("id", id)
      .eq("status", "confirmed")
    if (error) return NextResponse.json({ error: "update_failed" }, { status: 500 })
    return NextResponse.json({ ok: true, state: "arrived" })
  }

  const { error } = await sb
    .from("bookings")
    .update({ status: parsed.data.state })
    .eq("id", id)
    .eq("status", "confirmed")
  if (error) return NextResponse.json({ error: "update_failed" }, { status: 500 })
  return NextResponse.json({ ok: true, state: parsed.data.state })
}
