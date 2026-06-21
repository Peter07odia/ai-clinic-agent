-- Fix: turning a day/time OFF in the availability editor removed its template
-- but left already-generated open slots behind (generate_slots only inserts).
-- prune_orphan_slots() deletes a provider's OPEN slots that no longer match any
-- active template (closed day, or time outside hours). Booked/held are untouched.
-- Called from the availability save route before regenerating.

create or replace function public.prune_orphan_slots(p_provider uuid)
returns int language plpgsql
set search_path = '' as $$
declare n int; tz text := 'America/Toronto';
begin
  delete from public.slots s
  where s.provider_id = p_provider
    and s.status = 'open'
    and not exists (
      select 1 from public.availability_templates t
      where t.provider_id = p_provider
        and t.active
        and t.weekday = extract(dow from (s.start_at at time zone tz))::int
        and (s.start_at at time zone tz)::time >= t.start_time
        and (s.end_at   at time zone tz)::time <= t.end_time
    );
  get diagnostics n = row_count;
  return n;
end $$;

revoke execute on function public.prune_orphan_slots(uuid) from public;
grant execute on function public.prune_orphan_slots(uuid) to service_role;
