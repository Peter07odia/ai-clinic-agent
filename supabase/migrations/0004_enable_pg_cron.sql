-- Enable pg_cron and schedule the two background jobs the booking system needs.
-- Cron jobs run as the postgres superuser, so they bypass the EXECUTE revokes
-- on release_expired_holds()/generate_slots() (which block anon/authenticated).

create extension if not exists pg_cron;

-- Release abandoned holds (open->held that expired) back to open, every minute.
select cron.schedule(
  'release-expired-holds',
  '* * * * *',
  $$ select public.release_expired_holds(); $$
);

-- Keep a rolling 60-day window of bookable slots: regenerate nightly at 02:00 UTC.
-- generate_slots is idempotent (unique provider_id,start_at) so re-runs are safe.
select cron.schedule(
  'generate-slots-daily',
  '0 2 * * *',
  $$ select public.generate_slots(id, current_date, current_date + 60) from public.providers where active; $$
);

-- To inspect:  select * from cron.job;
-- Run history: select * from cron.job_run_details order by start_time desc;
