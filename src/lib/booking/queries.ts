import { getSupabaseServerClient } from "@/lib/supabase/server"
import type { DbProvider, DbAppointmentType, DbSlot } from "@/lib/supabase/types"

export async function getActiveLocations() {
  const sb = await getSupabaseServerClient()
  const { data, error } = await sb.from("locations")
    .select("id, slug, name, address, city, province, phone")
    .eq("active", true).order("name")
  if (error) throw error
  return data ?? []
}

export async function getProvidersForLocation(locationId: string): Promise<DbProvider[]> {
  const sb = await getSupabaseServerClient()
  const { data, error } = await sb.from("providers")
    .select("*").eq("location_id", locationId).eq("active", true).order("name")
  if (error) throw error
  return (data ?? []) as DbProvider[]
}

export async function getAppointmentTypes(): Promise<DbAppointmentType[]> {
  const sb = await getSupabaseServerClient()
  const { data, error } = await sb.from("appointment_types")
    .select("*").eq("active", true).order("default_minutes")
  if (error) throw error
  return (data ?? []) as DbAppointmentType[]
}

// Open slots for a location within [from, to). Optionally filter by provider.
export async function getOpenSlots(
  locationId: string, from: string, to: string, providerId?: string,
): Promise<DbSlot[]> {
  const sb = await getSupabaseServerClient()
  let q = sb.from("slots").select("*")
    .eq("location_id", locationId).eq("status", "open")
    .gte("start_at", from).lt("start_at", to).order("start_at")
  if (providerId && providerId !== "any") q = q.eq("provider_id", providerId)
  const { data, error } = await q
  if (error) throw error
  return (data ?? []) as DbSlot[]
}
