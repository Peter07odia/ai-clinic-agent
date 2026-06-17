# Valley View Booking System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a request→confirm patient booking system (two Peterborough clinics) to the existing Next.js 16 + Supabase site: patient `/book` flow, staff dashboard, slot-hold concurrency, encrypted health cards, and lifecycle emails.

**Architecture:** Schema already deployed to Supabase project `mdstlgpuzstyknmyfovc` (migrations `booking_01`–`booking_07`). Slots are materialized server-side by `generate_slots()`; all slot/booking writes go through Next.js Route Handlers acting as the "Edge Function" layer using a **service-role** Supabase client (clients only read open slots + own rows via RLS). Health cards are encrypted app-side before insert. Booking lifecycle is audited by the `log_booking_event` trigger.

**Tech Stack:** Next.js 16 App Router, React 19, `@supabase/ssr` + `supabase-js`, shadcn/Radix UI, Tailwind v4 (existing teal/navy/amber tokens), Zod, react-hook-form, react-day-picker, Resend (emails), Node `crypto` (AES-256-GCM) for health-card encryption.

**Visual direction (decided):** Reproduce the prototype's LAYOUT and INTERACTIONS, skinned with the existing site's design tokens (teal `--primary`, navy `--secondary`, amber `--accent-warm`, Geist fonts, shadcn components) — NOT the prototype's cream/Fraunces palette. `/book` must feel native to the rest of the site.

**Source of truth files:**
- Rulebook: `docs/valleyview_claude_code_handoff.md`
- Data contract (as-deployed): `supabase/migrations/0001_booking_system.sql`
- UI reference: `docs/valleyview_booking_prototype.jsx`

---

## Pre-flight: current state (already done, do NOT redo)

- ✅ Schema deployed & verified on `mdstlgpuzstyknmyfovc`: 9 booking tables, 6 functions, audit trigger, 11 RLS policies.
- ✅ Existing `locations` table reused (got `active` column added); old `appointments` table dropped.
- ✅ Functions hardened: pinned `search_path=''`, schema-qualified bodies, mutation RPCs (`create_booking`/`hold_slot`/`release_expired_holds`) revoked from PUBLIC, granted to `service_role` only. Smoke test proved hold race + audit + release.
- ✅ `src/lib/supabase/client.ts` (browser) and `server.ts` (anon, cookie-based) exist.

**NOT yet done:** seed providers/appointment_types, service-role client, Edge/Route Functions, patient UI, staff dashboard, Resend, pg_cron.

---

## File Structure

**Database / config**
- `supabase/migrations/0002_seed_booking_reference.sql` — seed providers + appointment_types, link to existing locations (idempotent).
- `.env.local` — add `SUPABASE_SERVICE_ROLE_KEY`, `HEALTH_CARD_ENC_KEY`, `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`.

**Server libs**
- `src/lib/supabase/service.ts` — service-role client (server-only). NEVER imported by client components.
- `src/lib/supabase/types.ts` — MODIFY: remove stale `DbAppointment`; add booking row types.
- `src/lib/booking/crypto.ts` — AES-256-GCM encrypt/decrypt for health card.
- `src/lib/booking/queries.ts` — read helpers (locations, providers, types, open slots) usable from server components.
- `src/lib/booking/schemas.ts` — Zod schemas for booking request + staff actions.

**API route handlers (the "Edge Function" layer — service role)**
- `src/app/api/booking/hold/route.ts` — POST: call `hold_slot`.
- `src/app/api/booking/release/route.ts` — POST: best-effort release a held slot (on back-nav / abandon).
- `src/app/api/booking/request/route.ts` — POST: encrypt health card, upsert patient, `create_booking`, send request email.
- `src/app/api/staff/requests/[id]/route.ts` — PATCH: confirm/decline (sets confirmed_at/by, cancelled_at/reason; trigger logs + releases).
- `src/app/api/staff/appointments/[id]/route.ts` — PATCH: arrived/no_show/completed.
- `src/app/api/staff/availability/route.ts` — POST: upsert weekly templates + exceptions, regenerate slots.

**Patient UI (`/book`)** — rewires existing components in `src/components/booking/`
- `src/app/book/page.tsx` — MODIFY: replace external-link picker with the multi-step flow.
- `src/components/booking/booking-flow.tsx` — client orchestrator (step state, hold timer).
- Reuse/rewire: `location-step.tsx`, `service-step.tsx`, `time-slot-step.tsx`, `patient-info-step.tsx`, `booking-stepper.tsx`, `booking-summary.tsx`.

**Staff UI (`/staff`)** — Phase 3
- `src/app/staff/layout.tsx`, `src/app/staff/login/page.tsx`, `src/app/staff/page.tsx`
- `src/components/staff/requests-queue.tsx`, `today-view.tsx`, `availability-editor.tsx`
- `src/middleware.ts` — protect `/staff` via Supabase session + `profiles.role`.

**Email** — Phase 4
- `src/lib/booking/email.ts` — Resend send + 5 templates.

---

## Phase 0 — Seed reference data + config

### Task 0.1: Seed providers and appointment types

**Files:**
- Create: `supabase/migrations/0002_seed_booking_reference.sql`

- [ ] **Step 1: Write the seed migration (idempotent; reuses existing location rows by slug)**

```sql
-- 0002 seed: appointment types + providers for the two existing clinics.
-- Locations already exist (marketing schema). Match by slug.
insert into public.appointment_types (name, default_minutes)
select v.name, v.mins from (values
  ('New patient registration', 30),
  ('Family medicine visit', 20),
  ('Walk-in follow-up', 15)
) as v(name, mins)
where not exists (select 1 from public.appointment_types t where t.name = v.name);

-- Providers from the prototype, attached to the matching location by slug.
do $$
declare lans uuid; pharm uuid;
begin
  select id into lans  from public.locations where slug = 'lansdowne-mall';
  select id into pharm from public.locations where slug = 'peterborough-pharmacy';

  if lans is not null then
    insert into public.providers (location_id, name, specialty)
    select lans, v.name, v.spec from (values
      ('Dr. A. Okafor', 'Family Medicine'),
      ('Dr. M. Singh',  'Family Medicine')
    ) as v(name, spec)
    where not exists (select 1 from public.providers p where p.name = v.name and p.location_id = lans);
  end if;

  if pharm is not null then
    insert into public.providers (location_id, name, specialty)
    select pharm, 'Dr. L. Tremblay', 'Walk-In & Family'
    where not exists (select 1 from public.providers p where p.name = 'Dr. L. Tremblay' and p.location_id = pharm);
  end if;
end $$;
```

- [ ] **Step 2: Apply via Supabase MCP**

Use `apply_migration` (project `mdstlgpuzstyknmyfovc`, name `booking_08_seed_reference`) with the SQL above.
Expected: `{"success":true}`.

- [ ] **Step 3: Verify seed**

Run via `execute_sql`:
```sql
select (select count(*) from appointment_types) as types,
       (select count(*) from providers) as providers,
       (select count(*) from locations where slug='peterborough-pharmacy') as pharm_exists;
```
Expected: `types>=3, providers=3, pharm_exists=1`. If `pharm_exists=0`, the marketing seed never inserted the pharmacy row — STOP and seed `locations` first (do not invent a row silently; confirm address/phone from `src/lib/constants.ts`).

- [ ] **Step 4: Commit**

```bash
git add supabase/migrations/0002_seed_booking_reference.sql
git commit -m "feat(booking): seed providers and appointment types"
```

### Task 0.2: Add environment variables

**Files:**
- Modify: `.env.local`

- [ ] **Step 1: Generate a health-card encryption key**

Run: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
Copy the output.

- [ ] **Step 2: Append to `.env.local`** (get service-role key from Supabase dashboard → Project Settings → API; Resend key from resend.com)

```
SUPABASE_SERVICE_ROLE_KEY=<service role key — server only, NEVER NEXT_PUBLIC>
HEALTH_CARD_ENC_KEY=<base64 32-byte key from step 1>
RESEND_API_KEY=<resend key — added in Phase 4>
BOOKING_FROM_EMAIL=bookings@valleyviewmedical.ca
```

- [ ] **Step 3: Confirm `.env.local` is gitignored**

Run: `git check-ignore .env.local`
Expected: prints `.env.local`. If nothing prints, STOP — add it to `.gitignore` before continuing.

- [ ] **Step 4: No commit** (env file is gitignored; nothing to commit).

---

## Phase 1 — Server foundation: service-role client, crypto, types, queries

### Task 1.1: Service-role Supabase client

**Files:**
- Create: `src/lib/supabase/service.ts`

- [ ] **Step 1: Write the client (server-only guard)**

```ts
import "server-only"
import { createClient } from "@supabase/supabase-js"

// Service-role client. Bypasses RLS. NEVER import from a client component.
// Used only inside route handlers for slot/booking/patient mutations.
export function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error("Missing Supabase service env vars")
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
```

- [ ] **Step 2: Verify `server-only` is installed**

Run: `node -e "require.resolve('server-only')"`
Expected: prints a path. If it throws, run `npm i server-only` and commit the lockfile change with this task.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: no new errors from `service.ts`.

- [ ] **Step 4: Commit**

```bash
git add src/lib/supabase/service.ts package.json package-lock.json
git commit -m "feat(booking): add service-role supabase client"
```

### Task 1.2: Health-card encryption

**Files:**
- Create: `src/lib/booking/crypto.ts`
- Test: `src/lib/booking/crypto.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from "vitest"
import { encryptHealthCard, decryptHealthCard } from "./crypto"

describe("health card crypto", () => {
  it("round-trips a value", () => {
    const enc = encryptHealthCard("1234-567-890")
    expect(enc).toBeInstanceOf(Buffer)
    expect(decryptHealthCard(enc)).toBe("1234-567-890")
  })
  it("produces different ciphertext each time (random IV)", () => {
    expect(encryptHealthCard("x").equals(encryptHealthCard("x"))).toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/booking/crypto.test.ts`
Expected: FAIL — module not found / functions undefined.
(If vitest is not installed: `npm i -D vitest` and add `"test": "vitest"` to package.json scripts, then re-run.)

- [ ] **Step 3: Implement AES-256-GCM**

```ts
import "server-only"
import { createCipheriv, createDecipheriv, randomBytes } from "crypto"

function key(): Buffer {
  const k = process.env.HEALTH_CARD_ENC_KEY
  if (!k) throw new Error("HEALTH_CARD_ENC_KEY not set")
  const buf = Buffer.from(k, "base64")
  if (buf.length !== 32) throw new Error("HEALTH_CARD_ENC_KEY must be 32 bytes (base64)")
  return buf
}

// layout: [12-byte iv][16-byte authTag][ciphertext]
export function encryptHealthCard(plain: string): Buffer {
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", key(), iv)
  const ct = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), ct])
}

export function decryptHealthCard(blob: Buffer): string {
  const iv = blob.subarray(0, 12)
  const tag = blob.subarray(12, 28)
  const ct = blob.subarray(28)
  const decipher = createDecipheriv("aes-256-gcm", key(), iv)
  decipher.setAuthTag(tag)
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString("utf8")
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `HEALTH_CARD_ENC_KEY=$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))") npx vitest run src/lib/booking/crypto.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/lib/booking/crypto.ts src/lib/booking/crypto.test.ts package.json package-lock.json
git commit -m "feat(booking): AES-256-GCM health card encryption"
```

### Task 1.3: Booking DB types + remove stale appointment type

**Files:**
- Modify: `src/lib/supabase/types.ts`

- [ ] **Step 1: Remove the `DbAppointment` interface** (table was dropped) and add booking types at the end of the file:

```ts
export interface DbProvider {
  id: string
  location_id: string
  name: string
  specialty: string | null
  active: boolean
  created_at: string
}

export interface DbAppointmentType {
  id: string
  name: string
  default_minutes: number
  active: boolean
}

export type SlotStatus = "open" | "held" | "booked" | "blocked"

export interface DbSlot {
  id: string
  provider_id: string
  location_id: string
  appointment_type_id: string | null
  start_at: string
  end_at: string
  status: SlotStatus
  hold_expires_at: string | null
  booking_id: string | null
  created_at: string
}

export type BookingStatus =
  | "pending" | "confirmed" | "declined" | "cancelled" | "completed" | "no_show"

export interface DbBooking {
  id: string
  slot_id: string | null
  patient_id: string
  provider_id: string
  location_id: string
  appointment_type_id: string | null
  reason: string | null
  status: BookingStatus
  source: string
  notes_internal: string | null
  consent_given_at: string | null
  confirmed_at: string | null
  confirmed_by: string | null
  cancelled_at: string | null
  cancel_reason: string | null
  created_at: string
}
```

- [ ] **Step 2: Find and fix any importers of `DbAppointment`**

Run: `grep -rn "DbAppointment" src/`
Expected after edit: only matches are `DbAppointmentType`. If `DbAppointment` (exact) still imported anywhere, update those call sites (the old `/api/appointments` route is being removed in Task 2.x; if it still exists, that's fine — it's deleted later).

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors referencing `types.ts`.

- [ ] **Step 4: Commit**

```bash
git add src/lib/supabase/types.ts
git commit -m "feat(booking): add booking db types, drop stale appointment type"
```

### Task 1.4: Booking Zod schemas

**Files:**
- Create: `src/lib/booking/schemas.ts`
- Test: `src/lib/booking/schemas.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from "vitest"
import { bookingRequestSchema } from "./schemas"

const valid = {
  slotId: "11111111-1111-1111-1111-111111111111",
  appointmentTypeId: "22222222-2222-2222-2222-222222222222",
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/lib/booking/schemas.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement schemas** (health-card format reuses the existing site rule `1234-567-890`)

```ts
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
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required" }) }),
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/lib/booking/schemas.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/lib/booking/schemas.ts src/lib/booking/schemas.test.ts
git commit -m "feat(booking): zod schemas for booking + staff actions"
```

### Task 1.5: Read query helpers

**Files:**
- Create: `src/lib/booking/queries.ts`

- [ ] **Step 1: Implement read helpers** (use anon server client — RLS allows reading active reference rows + open slots)

```ts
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
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/lib/booking/queries.ts
git commit -m "feat(booking): server-side read query helpers"
```

---

## Phase 2 — Booking Route Handlers (the write layer) + slot-hold proof

> ⛔ **CHECKPOINT GATE (from the brief):** After Task 2.3, STOP and confirm the migration + slot-hold function with the user before building the staff dashboard (Phase 3).

### Task 2.1: Hold + release route handlers

**Files:**
- Create: `src/app/api/booking/hold/route.ts`
- Create: `src/app/api/booking/release/route.ts`

- [ ] **Step 1: Implement `hold/route.ts`** (service role calls `hold_slot` RPC)

```ts
import { NextResponse } from "next/server"
import { getServiceClient } from "@/lib/supabase/service"
import { holdSchema } from "@/lib/booking/schemas"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = holdSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })

  const sb = getServiceClient()
  const { data, error } = await sb.rpc("hold_slot", { p_slot: parsed.data.slotId, p_minutes: 10 })
  if (error) return NextResponse.json({ error: "hold_failed" }, { status: 500 })
  if (data !== true) return NextResponse.json({ held: false }, { status: 409 }) // lost the race
  return NextResponse.json({ held: true, expiresInSeconds: 600 })
}
```

- [ ] **Step 2: Implement `release/route.ts`** (best-effort: only flips a held slot back to open)

```ts
import { NextResponse } from "next/server"
import { getServiceClient } from "@/lib/supabase/service"
import { holdSchema } from "@/lib/booking/schemas"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = holdSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })

  const sb = getServiceClient()
  // Only release if still held (don't disturb a booked slot).
  const { error } = await sb.from("slots")
    .update({ status: "open", hold_expires_at: null })
    .eq("id", parsed.data.slotId).eq("status", "held")
  if (error) return NextResponse.json({ error: "release_failed" }, { status: 500 })
  return NextResponse.json({ released: true })
}
```

- [ ] **Step 3: Typecheck + lint**

Run: `npx tsc --noEmit && npx eslint src/app/api/booking`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/api/booking/hold/route.ts src/app/api/booking/release/route.ts
git commit -m "feat(booking): slot hold + release route handlers"
```

### Task 2.2: Booking request route handler

**Files:**
- Create: `src/app/api/booking/request/route.ts`

- [ ] **Step 1: Implement request handler** (encrypt health card → upsert patient → `create_booking`; email deferred to Phase 4 via a TODO-free no-op import added then)

```ts
import { NextResponse } from "next/server"
import { getServiceClient } from "@/lib/supabase/service"
import { bookingRequestSchema } from "@/lib/booking/schemas"
import { encryptHealthCard } from "@/lib/booking/crypto"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = bookingRequestSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "validation", details: parsed.error.flatten() }, { status: 400 })
  }
  const r = parsed.data
  const sb = getServiceClient()

  // 1. patient (insert; health card encrypted app-side)
  const { data: patient, error: pErr } = await sb.from("patients").insert({
    full_name: r.fullName, dob: r.dob, phone: r.phone,
    email: r.email || null, address: r.address || null,
    health_card_enc: encryptHealthCard(r.healthCard),
  }).select("id").single()
  if (pErr || !patient) return NextResponse.json({ error: "patient_failed" }, { status: 500 })

  // 2. booking on the held slot (atomic; flips slot -> booked, booking -> pending)
  const { data: bookingId, error: bErr } = await sb.rpc("create_booking", {
    p_slot: r.slotId, p_patient: patient.id, p_type: r.appointmentTypeId,
    p_reason: r.reason || null, p_consent: new Date().toISOString(),
  })
  if (bErr) {
    const msg = bErr.message.includes("slot_unavailable") ? "slot_unavailable" : "booking_failed"
    return NextResponse.json({ error: msg }, { status: 409 })
  }
  return NextResponse.json({ bookingId, status: "pending" }, { status: 201 })
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/api/booking/request/route.ts
git commit -m "feat(booking): booking request handler with encrypted health card"
```

### Task 2.3: Prove the hold under concurrency (integration check) + CHECKPOINT

**Files:**
- Create: `scripts/booking-smoke.mjs` (temporary; removed after the checkpoint)

- [ ] **Step 1: Seed one provider with a template + slots for tomorrow** via Supabase MCP `execute_sql` (NOT rolled back — we want real slots to test against; clean up after):

```sql
-- pick the first Lansdowne provider, give it a template tomorrow, generate slots
do $$
declare prov uuid; appt uuid;
begin
  select p.id into prov from public.providers p
    join public.locations l on l.id = p.location_id
    where l.slug = 'lansdowne-mall' order by p.name limit 1;
  select id into appt from public.appointment_types where name = 'Family medicine visit' limit 1;
  insert into public.availability_templates (provider_id, appointment_type_id, weekday, start_time, end_time, slot_minutes)
  values (prov, appt, extract(dow from current_date + 1)::int, '09:00', '11:00', 30)
  on conflict do nothing;
  perform public.generate_slots(prov, current_date + 1, current_date + 1);
end $$;
select id from public.slots where status='open' order by start_at limit 1;
```
Record the returned slot id as `$SLOT`.

- [ ] **Step 2: Start the dev server**

Run: `npm run dev` (background). Confirm `http://localhost:3000` responds.

- [ ] **Step 3: Fire two concurrent holds at the same slot**

```bash
SLOT=<slot id from step 1>
for i in 1 2; do curl -s -XPOST localhost:3000/api/booking/hold \
  -H 'content-type: application/json' -d "{\"slotId\":\"$SLOT\"}" & done; wait
```
Expected: exactly ONE response `{"held":true,...}` and ONE `{"held":false}` (HTTP 409). If both succeed, STOP — the hold is broken.

- [ ] **Step 4: Verify slot is held in DB** via `execute_sql`:

```sql
select status, hold_expires_at from slots where id = '<SLOT>';
```
Expected: `status='held'`.

- [ ] **Step 5: Clean up test slots** via `execute_sql`:

```sql
delete from public.slots where status in ('open','held')
  and provider_id in (select p.id from providers p join locations l on l.id=p.location_id where l.slug='lansdowne-mall');
delete from public.availability_templates where start_time='09:00' and end_time='11:00';
```

- [ ] **Step 6: Remove the temp script**

```bash
rm -f scripts/booking-smoke.mjs
```

- [ ] **Step 7: ⛔ CHECKPOINT — report to user**

Report: migration confirmed live, seed applied, hold proven under concurrent HTTP requests (1 win / 1 lose). Ask for explicit go-ahead before Phase 3 (staff dashboard). Also confirm: enable pg_cron now? add Resend key now or in Phase 4?

---

## Phase 3 — Patient `/book` flow UI (skinned to site tokens)

> Reproduce prototype flow: Clinic → Visit+Physician → Time (hold) → Details → Pending.
> Use shadcn components + teal/navy/amber tokens. Reuse existing `src/components/booking/*` shells.

### Task 3.1: Booking flow orchestrator + step state
*(Full task detail — test: render flow, advance steps, hold timer counts down, back-nav calls release. To be expanded at execution time with exact component code mapped from `booking-flow.tsx` + existing step components.)*

### Task 3.2: Location step (server-fetched locations, location-first)
### Task 3.3: Visit type + physician step (incl. "First available")
### Task 3.4: Time step — 7-day strip + open-slot grid + 10-min hold countdown (calls /api/booking/hold)
### Task 3.5: Details step — react-hook-form + Zod, DOB calendar (react-day-picker), consent gate
### Task 3.6: Submit → /api/booking/request → Pending confirmation screen
### Task 3.7: Replace `src/app/book/page.tsx` picker with the flow; e2e manual test on mobile + keyboard

---

## Phase 4 — Staff dashboard + auth + emails

> ⚠️ Gated behind Phase 2 checkpoint approval.

### Task 4.1: Resend client + 5 lifecycle templates (`src/lib/booking/email.ts`)
### Task 4.2: Wire request/confirm/decline emails into the route handlers
### Task 4.3: Staff auth middleware (`src/middleware.ts`) — session + `profiles.role` gate on `/staff`
### Task 4.4: Staff login page (Supabase Auth)
### Task 4.5: Requests queue (confirm/decline + health-card VERIFY block; decrypt server-side only)
### Task 4.6: Today view (arrived / no_show / completed)
### Task 4.7: Availability editor (weekly templates + exceptions + live slot count → /api/staff/availability → generate_slots)
### Task 4.8: Reminder email at T-24h (pg_cron + route, or Supabase scheduled function)
### Task 4.9: Enable pg_cron; uncomment release-holds (every minute) + generate-slots (nightly, rolling 60-day) schedules

---

## Definition of Done (v1) — maps to brief

- [ ] Patient can book at either clinic → lands on `pending` (Phase 3) ✦ requires Tasks 2.2, 3.1–3.7
- [ ] Two patients cannot take the same slot (Task 2.3 proves it)
- [ ] Staff confirm a request → patient gets confirmation email (Tasks 4.2, 4.5)
- [ ] Staff set weekly schedule + exception → picker reflects generated slots (Task 4.7)
- [ ] Health card stored encrypted (Task 1.2, 2.2); `booking_events` shows lifecycle (trigger, deployed)
- [ ] Works on mobile, keyboard-accessible, respects reduced motion (Task 3.7)
- [ ] All user-facing copy says "PHIPA-aligned" (enforced in Phase 3/4 copy review)
```

