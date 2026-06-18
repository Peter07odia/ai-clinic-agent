-- Fix: generate_slots stored template times as UTC, so a 9:00 AM Toronto
-- schedule produced 9:00 UTC slots = 5:00 AM Toronto on the booking page.
-- Interpret template wall-clock times in America/Toronto instead.
-- (0001 has been updated to match; this migration makes the fix explicit.)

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
  tz text := 'America/Toronto';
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
