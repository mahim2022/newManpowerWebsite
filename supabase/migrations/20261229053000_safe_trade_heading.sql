create or replace function public.browse_worker_previews()
returns table(candidate_code text, experience_years smallint, labels text[])
language sql stable security definer set search_path = '' as $$
  select w.candidate_code, w.experience_years,
    array[case when w.current_role_title=any(array['Welder', 'Electrician', 'Plumber', 'Mason', 'Carpenter', 'Painter', 'Driver', 'Cleaner', 'Cook', 'Caregiver', 'Mechanic', 'Machine operator', 'Factory worker', 'Farm worker', 'Warehouse worker', 'Construction worker', 'Garment worker', 'Hotel attendant', 'Security guard', 'Helper', 'Technician', 'Other']) then w.current_role_title else 'Worker' end] || array(select label from unnest(array['Welder', 'Electrician', 'Plumber', 'Mason', 'Carpenter', 'Painter', 'Driver', 'Cleaner', 'Cook', 'Caregiver', 'Mechanic', 'Machine operator', 'Factory worker', 'Farm worker', 'Warehouse worker', 'Construction worker', 'Garment worker', 'Hotel attendant', 'Security guard', 'Helper', 'Technician', 'Other', 'TIG welding', 'MIG welding', 'Welding', 'Electrical wiring', 'Plumbing', 'Bricklaying', 'Carpentry', 'Painting', 'Driving', 'Cleaning', 'Cooking', 'Care work', 'Machine operation', 'Assembly', 'Packing', 'Sewing', 'Forklift operation', 'Scaffolding', 'Steel fixing', 'Tiling', 'Maintenance', 'Quality control', 'Food service', 'Farming', 'Bangla', 'English', 'Malay', 'Hindi', 'Arabic', 'Urdu', 'Mandarin', 'Japanese', 'Korean', 'Tamil']) label
      where label is distinct from w.current_role_title and label = any(w.desired_roles || w.skills || w.languages)
      order by label)
  from public.worker_profiles w
  where w.discoverable and w.consented_at is not null and w.public_preview_at is not null
    and w.candidate_code ~ '^BLS-[A-F0-9]{8}$'
  order by w.updated_at desc
$$;
revoke all on function public.browse_worker_previews() from public;
grant execute on function public.browse_worker_previews() to anon, authenticated;
