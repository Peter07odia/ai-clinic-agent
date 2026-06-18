-- T-24h reminder emails: track which confirmed bookings have already been
-- reminded so the hourly cron job never double-sends.
alter table public.bookings add column if not exists reminder_sent_at timestamptz;
