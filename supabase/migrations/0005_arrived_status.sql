-- Front-desk check-in: give "arrived" a real status (was faked in notes_internal)
-- plus an arrival timestamp. State machine becomes:
--   confirmed -> arrived | no_show | cancelled
--   arrived   -> completed | no_show
-- The log_booking_event trigger already audits any status change.

alter type booking_status add value if not exists 'arrived' after 'cancelled';
alter table public.bookings add column if not exists arrived_at timestamptz;
