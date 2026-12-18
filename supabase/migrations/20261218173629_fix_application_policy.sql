-- candidate_id already references worker_profiles. Reading it here recurses through the applicant visibility policy.
alter policy "Workers apply to open jobs worldwide" on public.applications
with check (
  candidate_id = (select auth.uid())
  and status = 'new'
  and employer_note = ''
  and exists (select 1 from public.jobs j where j.id = applications.job_id and j.status = 'open' and j.expires_at > now())
);
