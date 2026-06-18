-- ============================================================
-- Valley View Medical - Patient Booking System
-- Supabase / PostgreSQL schema (v1) — AS DEPLOYED to mdstlgpuzstyknmyfovc
--
-- Booking model: request -> staff confirm. Location-first.
-- Slots are MATERIALIZED server-side from availability rules.
-- All booking/slot writes go through Edge Functions (service role).
-- Health card is encrypted at the application layer (see notes).
--
-- NOTE: This file reflects reconciliation with the PRE-EXISTING marketing
-- schema already in the database:
--   * `locations` already existed (richer shape: slug/city/province/lat/lng).
--     We ALTERed it to add `active boolean` rather than recreating it.
--   * The old simple `appointments` table was DROPPED (replaced by `bookings`).
--   * SECURITY DEFINER functions are hardened: pinned `search_path = ''`,
--     all object refs schema-qualified, EXECUTE revoked from PUBLIC so only
--     the service role (Edge Functions) can call the mutation RPCs.
-- ============================================================

create extension if not exists pgcrypto;

-- ---------- enums ----------
do $$ begin
  create type booking_status as enum ('pending','confirmed','declined','cancelled','completed','no_show');
exception when duplicate_object then null; end $$;

do $$ begin
  create type slot_status as enum ('open','held','booked','blocked');
exception when duplicate_object then null; end $$;

do $$ begin
  create type staff_role_t as enum ('admin','front_desk','provider');
exception when duplicate_object then null; end $$;

-- ---------- reconcile pre-existing tables ----------
-- `locations` already exists from the marketing site; add `active` so booking
-- RLS (`using (active)`) and provider FKs work against the shared table.
alter table public.locations add column if not exists active boolean not null default true;
-- Old simple appointments model (0 rows) replaced by `bookings`.
drop table if exists public.appointments cascade;

-- ---------- core booking tables ----------
create table if not exists providers (
  id          uuid primary key default gen_random_uuid(),
  location_id uuid not null references locations(id) on delete restrict,
  name        text not null,
  specialty   text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);
-- v1 = one provider belongs to one location.

create table if not exists appointment_types (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  default_minutes int  not null default 30,
  active          boolean not null default true
);

create table if not exists profiles (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  role        staff_role_t not null default 'front_desk',
  location_id uuid references locations(id),
  provider_id uuid references providers(id),
  full_name   text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists availability_templates (
  id                  uuid primary key default gen_random_uuid(),
  provider_id         uuid not null references providers(id) on delete cascade,
  appointment_type_id uuid references appointment_types(id),
  weekday             smallint not null check (weekday between 0 and 6),
  start_time          time not null,
  end_time            time not null,
  slot_minutes        int  not null default 30 check (slot_minutes > 0),
  valid_from          date,
  valid_until         date,
  active              boolean not null default true,
  check (end_time > start_time)
);

create table if not exists availability_exceptions (
  id          uuid primary key default gen_random_uuid(),
  provider_id uuid not null references providers(id) on delete cascade,
  date        date not null,
  start_time  time,
  end_time    time,
  type        text not null check (type in ('block','open')),
  reason      text,
  created_at  timestamptz not null default now()
);

create table if not exists slots (
  id                  uuid primary key default gen_random_uuid(),
  provider_id         uuid not null references providers(id) on delete cascade,
  location_id         uuid not null references locations(id),
  appointment_type_id uuid references appointment_types(id),
  start_at            timestamptz not null,
  end_at              timestamptz not null,
  status              slot_status not null default 'open',
  hold_expires_at     timestamptz,
  booking_id          uuid,
  created_at          timestamptz not null default now(),
  unique (provider_id, start_at)
);
create index if not exists idx_slots_lookup on slots (location_id, status, start_at);
create index if not exists idx_slots_hold on slots (status, hold_expires_at);

create table if not exists patients (
  id                 uuid primary key default gen_random_uuid(),
  auth_user_id       uuid references auth.users(id),
  full_name          text not null,
  dob                date not null,
  health_card_enc    bytea,                            -- ENCRYPTED app-side. Never store plaintext.
  health_card_version text,
  phone              text not null,
  email              text,
  address            text,
  verified_at        timestamptz,
  created_at         timestamptz not null default now()
);
create index if not exists idx_patients_phone on patients (phone);

create table if not exists bookings (
  id                  uuid primary key default gen_random_uuid(),
  slot_id             uuid references slots(id),
  patient_id          uuid not null references patients(id),
  provider_id         uuid not null references providers(id),
  location_id         uuid not null references locations(id),
  appointment_type_id uuid references appointment_types(id),
  reason              text,
  status              booking_status not null default 'pending',
  source              text not null default 'web',
  notes_internal      text,
  consent_given_at    timestamptz,
  confirmed_at        timestamptz,
  confirmed_by        uuid references auth.users(id),
  cancelled_at        timestamptz,
  cancel_reason       text,
  created_at          timestamptz not null default now()
);
create index if not exists idx_bookings_status on bookings (location_id, status, created_at);

do $$ begin
  alter table slots
    add constraint fk_slot_booking foreign key (booking_id) references bookings(id) on delete set null;
exception when duplicate_object then null; end $$;

create table if not exists booking_events (
  id          uuid primary key default gen_random_uuid(),
  booking_id  uuid references bookings(id) on delete cascade,
  actor       text,
  event_type  text not null,
  payload     jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists idx_events_booking on booking_events (booking_id, created_at);

-- ============================================================
-- FUNCTIONS (hardened: pinned search_path, schema-qualified)
-- ============================================================

create or replace function public.generate_slots(p_provider uuid, p_from date, p_to date)
returns int language plpgsql
set search_path = '' as $$
declare
  d date := p_from;
  tmpl record;
  cur timestamptz;
  day_end timestamptz;
  loc uuid;
  n int := 0;
  tz text := 'America/Toronto';  -- clinic timezone; template times are wall-clock
begin
  select location_id into loc from public.providers where id = p_provider;
  while d <= p_to loop
    for tmpl in
      select * from public.availability_templates t
      where t.provider_id = p_provider and t.active
        and t.weekday = extract(dow from d)::int
        and (t.valid_from  is null or d >= t.valid_from)
        and (t.valid_until is null or d <= t.valid_until)
    loop
      if not exists (
        select 1 from public.availability_exceptions e
        where e.provider_id = p_provider and e.date = d
          and e.type = 'block' and e.start_time is null
      ) then
        -- Interpret template wall-clock times in the clinic timezone, so "09:00"
        -- means 9 AM in Toronto, not 9 AM UTC.
        cur     := (d + tmpl.start_time) at time zone tz;
        day_end := (d + tmpl.end_time)   at time zone tz;
        while cur + make_interval(mins => tmpl.slot_minutes) <= day_end loop
          insert into public.slots (provider_id, location_id, appointment_type_id, start_at, end_at, status)
          values (p_provider, loc, tmpl.appointment_type_id, cur,
                  cur + make_interval(mins => tmpl.slot_minutes), 'open')
          on conflict (provider_id, start_at) do nothing;
          n := n + 1;
          cur := cur + make_interval(mins => tmpl.slot_minutes);
        end loop;
      end if;
    end loop;
    d := d + 1;
  end loop;
  return n;
end $$;

create or replace function public.hold_slot(p_slot uuid, p_minutes int default 10)
returns boolean language plpgsql security definer
set search_path = '' as $$
declare won int;
begin
  update public.slots
     set status = 'held', hold_expires_at = now() + make_interval(mins => p_minutes)
   where id = p_slot and status = 'open';
  get diagnostics won = row_count;
  return won > 0;
end $$;

create or replace function public.release_expired_holds()
returns int language plpgsql security definer
set search_path = '' as $$
declare n int;
begin
  update public.slots set status = 'open', hold_expires_at = null
   where status = 'held' and hold_expires_at < now();
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.create_booking(
  p_slot uuid, p_patient uuid, p_type uuid, p_reason text, p_consent timestamptz
) returns uuid language plpgsql security definer
set search_path = '' as $$
declare s record; b uuid;
begin
  select * into s from public.slots where id = p_slot for update;
  if s.id is null then raise exception 'slot_not_found'; end if;
  if s.status not in ('open','held') then raise exception 'slot_unavailable'; end if;

  insert into public.bookings (slot_id, patient_id, provider_id, location_id, appointment_type_id, reason, status, consent_given_at)
  values (p_slot, p_patient, s.provider_id, s.location_id, p_type, p_reason, 'pending', p_consent)
  returning id into b;

  update public.slots set status = 'booked', booking_id = b, hold_expires_at = null where id = p_slot;
  return b;
end $$;

create or replace function public.log_booking_event() returns trigger language plpgsql security definer
set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.booking_events (booking_id, actor, event_type, payload)
    values (new.id, coalesce(new.source,'system'), 'created', jsonb_build_object('status', new.status));
  elsif tg_op = 'UPDATE' and new.status is distinct from old.status then
    insert into public.booking_events (booking_id, actor, event_type, payload)
    values (new.id, coalesce(auth.uid()::text,'system'), new.status::text,
            jsonb_build_object('from', old.status, 'to', new.status));
    if new.status in ('declined','cancelled') then
      update public.slots set status = 'open', booking_id = null, hold_expires_at = null where booking_id = new.id;
    end if;
  end if;
  return new;
end $$;

drop trigger if exists trg_booking_events on bookings;
create trigger trg_booking_events
  after insert or update on bookings
  for each row execute function public.log_booking_event();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
create or replace function public.staff_role() returns staff_role_t
  language sql stable security definer
  set search_path = '' as $$
  select role from public.profiles where user_id = auth.uid() and active;
$$;

alter table providers              enable row level security;
alter table appointment_types      enable row level security;
alter table profiles               enable row level security;
alter table availability_templates enable row level security;
alter table availability_exceptions enable row level security;
alter table slots                  enable row level security;
alter table patients               enable row level security;
alter table bookings               enable row level security;
alter table booking_events         enable row level security;

do $$ begin create policy ref_read_providers on providers for select using (active);
exception when duplicate_object then null; end $$;
do $$ begin create policy ref_read_types on appointment_types for select using (active);
exception when duplicate_object then null; end $$;
do $$ begin create policy open_slots_read on slots for select using (status = 'open' or staff_role() is not null);
exception when duplicate_object then null; end $$;

do $$ begin create policy staff_templates on availability_templates for all
  using (staff_role() is not null) with check (staff_role() is not null);
exception when duplicate_object then null; end $$;
do $$ begin create policy staff_exceptions on availability_exceptions for all
  using (staff_role() is not null) with check (staff_role() is not null);
exception when duplicate_object then null; end $$;
do $$ begin create policy staff_bookings_rw on bookings for all
  using (staff_role() is not null) with check (staff_role() is not null);
exception when duplicate_object then null; end $$;
do $$ begin create policy staff_patients_rw on patients for all
  using (staff_role() is not null) with check (staff_role() is not null);
exception when duplicate_object then null; end $$;
do $$ begin create policy staff_events_read on booking_events for select using (staff_role() is not null);
exception when duplicate_object then null; end $$;

do $$ begin create policy patient_self on patients for select using (auth_user_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin create policy patient_own_bookings on bookings for select
  using (patient_id in (select id from patients where auth_user_id = auth.uid()));
exception when duplicate_object then null; end $$;
do $$ begin create policy profile_self on profiles for select using (user_id = auth.uid() or staff_role() = 'admin');
exception when duplicate_object then null; end $$;

-- ============================================================
-- FUNCTION EXECUTE GRANTS
-- Mutation RPCs are NOT client-callable. Revoke from PUBLIC (anon/authenticated
-- inherit via PUBLIC) and grant only to service_role for Edge Functions.
-- staff_role() stays public-callable: it is used inside RLS policies.
-- ============================================================
revoke execute on function public.generate_slots(uuid, date, date) from public;
revoke execute on function public.hold_slot(uuid, int) from public;
revoke execute on function public.release_expired_holds() from public;
revoke execute on function public.create_booking(uuid, uuid, uuid, text, timestamptz) from public;
revoke execute on function public.log_booking_event() from public;

grant execute on function public.generate_slots(uuid, date, date) to service_role;
grant execute on function public.hold_slot(uuid, int) to service_role;
grant execute on function public.release_expired_holds() to service_role;
grant execute on function public.create_booking(uuid, uuid, uuid, text, timestamptz) to service_role;

-- ============================================================
-- SCHEDULING (pg_cron) - ENABLE THE EXTENSION FIRST, then uncomment.
-- Without these, holds never expire and slots never regenerate.
-- ============================================================
-- select cron.schedule('release-holds', '* * * * *', $$ select release_expired_holds(); $$);
-- select cron.schedule('generate-slots', '0 2 * * *',
--   $$ select generate_slots(id, current_date, current_date + 60) from providers where active; $$);

-- ============================================================
-- SEED — see 0002_seed_booking_reference.sql (locations already exist; we seed
-- providers + appointment_types and reuse the existing location rows).
-- ============================================================
