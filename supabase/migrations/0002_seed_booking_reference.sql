-- 0002 seed: the two Peterborough clinics + appointment types + providers.
-- NOTE: the DB previously held stale Durham-area rows (Courtice/Oshawa/Whitby);
-- those are left untouched for manual review. We add the Peterborough clinics
-- that match src/lib/constants.ts (the live site) and the booking brief.
-- Idempotent throughout (match by slug / name).

-- ---- locations (match src/lib/constants.ts) ----
insert into public.locations (slug, name, address, city, province, postal_code, phone, fax, email, lat, lng, google_maps_url, active)
select * from (values
  ('lansdowne-mall',
   'Valleyview Medical Centre - Lansdowne Mall',
   '769 Borden Ave', 'Peterborough', 'ON', '',
   '905-434-1912', '905-595-1414', 'Valleyviewmedical.css@gmail.com',
   44.284, -78.331,
   'https://www.google.com/maps/dir/?api=1&destination=769%20Borden%20Ave%2C%20Peterborough%2C%20ON', true),
  ('peterborough-pharmacy',
   'Valleyview Medical Centre - Peterborough Pharmacy',
   '1774 Lansdowne St', 'Peterborough', 'ON', 'K9K 2A4',
   '705-813-8007', null, 'Valleyviewmedical.lss@gmail.com',
   44.281, -78.379,
   'https://www.google.com/maps/dir/?api=1&destination=1774%20Lansdowne%20St%2C%20Peterborough%2C%20ON%20K9K%202A4', true)
) as v(slug, name, address, city, province, postal_code, phone, fax, email, lat, lng, google_maps_url, active)
where not exists (select 1 from public.locations l where l.slug = v.slug);

-- ---- appointment types ----
insert into public.appointment_types (name, default_minutes)
select v.name, v.mins from (values
  ('New patient registration', 30),
  ('Family medicine visit', 20),
  ('Walk-in follow-up', 15)
) as v(name, mins)
where not exists (select 1 from public.appointment_types t where t.name = v.name);

-- ---- providers (attached to the matching location by slug) ----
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
