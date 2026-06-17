# Valley View Booking System — Claude Code Handoff Brief

**Read this first.** It is the rulebook. The other three files are the detail:
`valleyview_booking_system_plan.md` (architecture), `valleyview_booking_schema.sql`
(data contract), `valleyview_booking_prototype.jsx` (UI reference). Where any file
conflicts with this brief, this brief wins.

## What we're building
A patient pre-registration + appointment booking system for Valley View Medical
Centre's **two Peterborough clinics** (Lansdowne Mall, Peterborough Pharmacy), bolted
onto the existing Next.js site. Patients pick a real open slot and submit intake;
**clinic staff review and confirm** before it's a booking. Plus a staff dashboard to
manage availability, confirm requests, and run the day.

## Stack
- Existing Next.js site (Vercel). Add the booking flow at `/book` and a staff area.
- Supabase: Postgres + Auth + Edge Functions. Apply `valleyview_booking_schema.sql` as the first migration.
- Transactional email via Resend (request / confirm / decline / reminder / cancel).
- Patient auth: passwordless (magic link / OTP). Staff auth: Supabase Auth + role in `profiles`.

## Non-negotiable architecture rules
1. **Request → confirm, never instant-book.** Patient endpoint state is `pending`. Staff confirmation is the gate. Do not "simplify" to instant booking.
2. **Location-first.** Every provider, slot, request, and staff view is scoped to one clinic. The patient flow starts with choosing a location.
3. **Slots are generated server-side** from `availability_templates` minus `availability_exceptions` via `generate_slots()`, materialized on a rolling 60-day window. The UI never generates slots client-side.
4. **Concurrency via atomic hold.** Selecting a slot calls `hold_slot()` (open→held, 10-min expiry). `release_expired_holds()` runs every minute. Booking creation goes through `create_booking()`. No race conditions, no double-booking.
5. **No client writes to `slots` / `bookings` / `patients`.** All mutations run through Edge Functions using the service role. RLS only grants client reads (open slots, own bookings, staff reads).
6. **Health card is encrypted at the app layer** before insert (`patients.health_card_enc bytea`). Never store plaintext. Decrypt server-side only for authorized staff.
7. **Audit everything.** The `log_booking_event` trigger writes every status change to `booking_events`. Don't bypass it.
8. **PHIPA-aligned, not "PHIPA-compliant."** Use that wording in any user-facing or doc copy. We deliver the technical foundation; org-side compliance is the clinic's.

## Booking state machine
`pending → confirmed | declined | cancelled`; `confirmed → completed | no_show | cancelled`.
Declined/cancelled releases the slot back to `open` (handled in the trigger).

## In v1 (build this)
- Location → visit type → provider → slot picker (with hold) → intake → pending confirmation.
- Staff: requests queue (confirm/decline), today view (arrived/no-show), availability editor (weekly templates + exceptions), audit trail.
- Email notifications on the five lifecycle events. Reminder at T-24h.
- Passwordless patient verification step between intake and confirmation **(stubbed in the prototype — implement per plan)**.

## NOT in v1 (do not build)
- OSCAR integration / bi-directional sync. v1 is source of truth; staff mirror to OSCAR manually.
- Amazon Connect / call-centre hooks. (The schema is designed to support it later — leave the seam, don't build it.)
- SMS, online payments / no-show fees, multi-provider-per-location, remote walk-in queue.

## Prototype: what's real vs. illustrative
- **Real (match it):** the flow order, the request→confirm model, location-first, the hold countdown, the health-card "verify" block in the staff queue, the availability editor interaction (toggle day → start/end/slot-length → live slot count → exceptions), the DOB calendar picker.
- **Illustrative only:** mock data, in-memory state, hard-coded times. Replace with Supabase + Edge Functions per the schema.

## Definition of done (v1)
- A patient can book at either clinic and lands on `pending`; staff see it in the queue, confirm it, and the patient gets a confirmation email.
- Two patients cannot take the same slot (hold proven under concurrent clicks).
- Staff set a weekly schedule + an exception, and the picker reflects generated slots.
- Health card is stored encrypted; `booking_events` shows the full lifecycle.
- Works on mobile, keyboard-accessible, respects reduced motion.

---

## Open decisions / implementation notes (from handoff conversation)
- **pg_cron must be enabled first.** The `release-holds` and `generate-slots` schedules are commented at the bottom of the schema. Enable the `pg_cron` extension in Supabase, then uncomment — otherwise holds never expire and slots never regenerate.
- **Health-card encryption is app-layer by design.** The Edge Function encrypts before insert (Supabase Vault or KMS key), NOT Postgres-side pgcrypto, to avoid DB-side key management leaking the key into queries. Wire the actual encrypt/decrypt in the Edge Function — do not store the number raw.
- **Walk-in vs. scheduled (open).** v1 is registration + scheduled appointments only; walk-ins remain first-come. A remote walk-in queue is Phase 2 — do not let it slip into v1 silently.

## Starter prompt
> We're adding a patient booking system to this Next.js + Supabase project. Read
> `/docs/valleyview_claude_code_handoff.md` first — it's the rulebook — then
> `/docs/valleyview_booking_system_plan.md` and `/docs/valleyview_booking_schema.sql`.
> Use `valleyview_booking_prototype.jsx` as the UI reference for look, flow, and the
> availability editor. Start by (1) applying the schema as a migration and seeding the
> two locations + appointment types, then (2) scaffolding the patient `/book` flow
> (location → visit → provider → slot picker → intake → pending). Booking and
> slot writes go through Edge Functions only — never the client. Confirm the migration
> and the slot-hold Edge Function with me before building the staff dashboard.
