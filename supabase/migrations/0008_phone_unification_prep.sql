-- Phase 2 of phone-IVR unification: Supabase prep so the Amazon Connect Lambda
-- can read/write Supabase (replacing DynamoDB). Additive; does not affect the web app.

-- 1. refill_requests — the phone IVR lets patients request prescription refills.
create table if not exists public.refill_requests (
  id            uuid primary key default gen_random_uuid(),
  patient_id    uuid not null references public.patients(id) on delete cascade,
  items         text,
  status        text not null default 'pending' check (status in ('pending','handled','declined')),
  source        text not null default 'phone',
  created_at    timestamptz not null default now(),
  handled_at    timestamptz,
  handled_by    uuid references auth.users(id)
);
create index if not exists idx_refill_status on public.refill_requests (status, created_at);
alter table public.refill_requests enable row level security;
do $$ begin
  create policy staff_refills_rw on public.refill_requests for all
    using (staff_role() is not null) with check (staff_role() is not null);
exception when duplicate_object then null; end $$;

-- 2. phone normalization — bare last-10-digit, matches the IVR's normalizePhone
-- (strip non-digits, drop leading country code) for exact caller-ID lookup.
alter table public.patients
  add column if not exists phone_normalized text
  generated always as (right(regexp_replace(coalesce(phone,''), '\D', '', 'g'), 10)) stored;
create index if not exists idx_patients_phone_norm on public.patients (phone_normalized);

-- 3. create_phone_booking — book a slot AND auto-confirm (phone callers expect
-- instant confirmation, unlike the web request->confirm model). Reuses the same
-- atomic create_booking (slot lock + uniqueness), then confirms + tags source.
create or replace function public.create_phone_booking(
  p_slot uuid, p_patient uuid, p_type uuid, p_reason text
) returns uuid language plpgsql security definer
set search_path = '' as $$
declare b uuid;
begin
  b := public.create_booking(p_slot, p_patient, p_type, p_reason, now());
  update public.bookings
    set status = 'confirmed', confirmed_at = now(), source = 'phone'
    where id = b;
  return b;
end $$;
revoke execute on function public.create_phone_booking(uuid,uuid,uuid,text) from public;
grant execute on function public.create_phone_booking(uuid,uuid,uuid,text) to service_role;
