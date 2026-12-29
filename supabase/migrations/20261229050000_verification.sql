create or replace function public.browse_worker_previews()
returns table(candidate_code text, experience_years smallint, labels text[])
language sql stable security definer set search_path = '' as $$
  select w.candidate_code, w.experience_years,
    array(select label from unnest(array['Welder', 'Electrician', 'Plumber', 'Mason', 'Carpenter', 'Painter', 'Driver', 'Cleaner', 'Cook', 'Caregiver', 'Mechanic', 'Machine operator', 'Factory worker', 'Farm worker', 'Warehouse worker', 'Construction worker', 'Garment worker', 'Hotel attendant', 'Security guard', 'Helper', 'Technician', 'Other', 'TIG welding', 'MIG welding', 'Welding', 'Electrical wiring', 'Plumbing', 'Bricklaying', 'Carpentry', 'Painting', 'Driving', 'Cleaning', 'Cooking', 'Care work', 'Machine operation', 'Assembly', 'Packing', 'Sewing', 'Forklift operation', 'Scaffolding', 'Steel fixing', 'Tiling', 'Maintenance', 'Quality control', 'Food service', 'Farming', 'Bangla', 'English', 'Malay', 'Hindi', 'Arabic', 'Urdu', 'Mandarin', 'Japanese', 'Korean', 'Tamil']) label
      where label = any(array[w.current_role_title] || w.desired_roles || w.skills || w.languages)
      order by (label is not distinct from w.current_role_title) desc, label)
  from public.worker_profiles w
  where w.discoverable and w.consented_at is not null and w.public_preview_at is not null
    and w.candidate_code ~ '^BLS-[A-F0-9]{8}$'
  order by w.updated_at desc
$$;
revoke all on function public.browse_worker_previews() from public;
grant execute on function public.browse_worker_previews() to anon, authenticated;




create table public.employer_terms(owner_id uuid references public.employers(user_id) on delete cascade,version text,accepted_at timestamptz default now(),primary key(owner_id,version));
create table public.vacancy_cases(id uuid primary key default gen_random_uuid(),owner_id uuid not null references public.employers(user_id),payload jsonb not null default '{}',stage text not null default 'draft',note text default '',job_id uuid references public.jobs,updated_at timestamptz default now());
create table public.vacancy_files(id uuid primary key default gen_random_uuid(),case_id uuid not null references public.vacancy_cases,owner_id uuid not null references public.employers(user_id),kind text not null,path text not null,filename text not null,expiry date,decision text default 'pending',note text default '',created_at timestamptz default now());
create table public.verification_events(id uuid primary key default gen_random_uuid(),case_id uuid references public.vacancy_cases,owner_id uuid not null,actor uuid not null,action text not null,note text,created_at timestamptz default clock_timestamp());
do $$ declare t text; begin
foreach t in array array['employer_terms','vacancy_cases','vacancy_files','verification_events'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from anon, authenticated',t);
 execute format('grant select on public.%I to authenticated',t);
 execute format('create policy read_private on public.%I for select to authenticated using (owner_id=(select auth.uid()) or (select public.is_marketplace_admin()))',t);
end loop;end $$;
create index vacancy_cases_owner on public.vacancy_cases(owner_id);
create index vacancy_file_case on public.vacancy_files(case_id);
create index vacancy_file_path on public.vacancy_files(path);
create index verification_case on public.verification_events(case_id);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('recruitment-evidence','recruitment-evidence',false,10485760,array['application/pdf','image/jpeg','image/png','application/vnd.openxmlformats-officedocument.wordprocessingml.document']);
create policy evidence_add on storage.objects for insert to authenticated with check(bucket_id='recruitment-evidence' and (storage.foldername(name))[1]=auth.uid()::text and exists(select from public.employers where user_id=auth.uid()));
create policy evidence_view on storage.objects for select to authenticated using(bucket_id='recruitment-evidence' and ((storage.foldername(name))[1]=auth.uid()::text or public.is_marketplace_admin()));
create policy evidence_remove on storage.objects for delete to authenticated using(bucket_id='recruitment-evidence' and (storage.foldername(name))[1]=auth.uid()::text and not exists(select from public.vacancy_files f where f.path=name));
drop policy "Employers publish their own jobs" on public.jobs;
revoke insert,update on public.jobs from authenticated;
grant update(status) on public.jobs to authenticated;
drop policy "Employers and admins update jobs" on public.jobs;
create policy close_only on public.jobs for update to authenticated using (employer_id=auth.uid() or public.is_marketplace_admin()) with check(status='closed');

create function public.review_vacancy(op text, cid uuid default null, args jsonb default '{}') returns uuid language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); c public.vacancy_cases; f public.vacancy_files; j public.jobs; admin boolean:=public.is_marketplace_admin(); reason text:=left(trim(coalesce(args->>'note','')),1500); doc_type text:=args->>'kind'; p text:=args->>'path'; v text:='2026-12-v1'; deadline timestamptz;
begin
 if uid is null or op is null then raise exception 'Sign in required';end if;
 if op='accept' then
  if args->>'version' is distinct from v then raise exception 'Refresh the notice';end if;
  insert into public.employer_terms(owner_id,version) values(uid,v) on conflict do nothing;return uid;
 end if;
 if op='draft' and cid is null then insert into public.vacancy_cases(owner_id) values(uid) returning id into cid;end if;
 select * into c from public.vacancy_cases where id=cid for update;
 if not found then raise exception 'Case not found';end if;
 if op in ('draft','attach','remove','reuse','submit') then
  if c.owner_id<>uid or c.stage not in ('draft','changes') then raise exception 'This submission is locked';end if;
  if not exists(select from public.employer_terms where owner_id=uid and version=v) then raise exception 'Accept the employer notice first';end if;
  if op='draft' then
   if jsonb_typeof(args)<>'object' or pg_column_size(args)>64000 then raise exception 'Invalid draft';end if;
   update public.vacancy_cases set payload=args where id=cid; reason:='';
  elsif op='attach' then
   if doc_type is null or doc_type not in ('Demand letter','Company registration','Hiring approval or quota','Power of attorney','Employment contract','Bangladesh clearance','Mission attestation','Other') or split_part(p,'/',1)<>uid::text or not exists(select from storage.objects where bucket_id='recruitment-evidence' and name=p and owner_id=uid::text) then raise exception 'Check file and category';end if;
   insert into public.vacancy_files(case_id,owner_id,kind,path,filename,expiry) values(cid,uid,doc_type,p,left(args->>'filename',200),nullif(args->>'expiry','')::date);reason:=doc_type;
  elsif op='reuse' then
   select * into f from public.vacancy_files where id=(args->>'file')::uuid and owner_id=uid and kind='Company registration' and decision='approved' and case_id<>cid and (expiry is null or expiry>=current_date);
   if not found or exists(select from public.vacancy_files where case_id=cid and path=f.path) then raise exception 'Choose a valid registration';end if;
   insert into public.vacancy_files(case_id,owner_id,kind,path,filename,expiry) values(cid,uid,f.kind,f.path,f.filename,f.expiry);reason:=f.kind;
  elsif op='remove' then
   delete from public.vacancy_files where case_id=cid and id=(args->>'file')::uuid returning kind into reason;
   if not found then raise exception 'File not found';end if;
  else
   select * into j from jsonb_populate_record(null::public.jobs,args);
   if j.positions not between 1 and 500 or j.salary_min<0 or j.salary_max<0 or j.salary_min>j.salary_max or j.salary_currency !~ '^[A-Z]{3}$' then raise exception 'Check positions and salary';end if;
   if coalesce(length(trim(j.title)),0)<4 or coalesce(length(trim(j.description)),0)<40 or coalesce(length(trim(j.country)),0)<2 or coalesce(length(trim(j.location)),0)<2 or coalesce(length(trim(j.employer_name)),0)<2 or coalesce(length(j.category),0)<2 then raise exception 'Complete all required vacancy details';end if;
   if (select count(distinct kind) from public.vacancy_files where case_id=cid and kind in ('Demand letter','Company registration'))<>2 or exists(select from public.vacancy_files where case_id=cid and (decision='rejected' or expiry<current_date)) then raise exception 'Attach the demand letter and company registration. Replace rejected or expired files.';end if;
   update public.vacancy_cases set stage='submitted',payload=args,note='' where id=cid;
   update public.vacancy_files set decision='pending',note='' where case_id=cid;
   reason:='Employer confirmed vacancy accuracy and authority';
  end if;
 else
  if admin is not true or uid=c.owner_id then raise exception 'Independent administrator required';end if;
  if op in ('changes','rejected','reject_file','suspend') and length(reason)<3 then raise exception 'Give a reason';end if;
  if op='suspend' and c.stage='approved' then
   update public.jobs set status='closed' where id=c.job_id;
   update public.vacancy_cases set stage='suspended',note=reason where id=cid;
  elsif c.stage<>'submitted' then raise exception 'Not awaiting review';
  elsif op in ('approve_file','reject_file') then
   update public.vacancy_files set decision=case when op='approve_file' then 'approved' else 'rejected' end,note=reason where id=(args->>'file')::uuid and case_id=cid returning * into f;
   if not found then raise exception 'File not found';end if;
   reason:=f.kind||' '||f.filename||' '||reason;
  elsif op in ('changes','rejected') then update public.vacancy_cases set stage=op,note=reason where id=cid;
  elsif op='approve' then
   if not exists(select from public.employer_reviews where user_id=c.owner_id and status='approved') or not exists(select from public.employer_terms where owner_id=c.owner_id and version=v) then raise exception 'Verify the employer and acknowledgement first';end if;
   if exists(select from public.vacancy_files where case_id=cid and (decision<>'approved' or expiry<current_date)) or (select count(distinct kind) from public.vacancy_files where case_id=cid and kind in ('Company registration','Demand letter'))<>2 then raise exception 'Approve every current document first';end if;
   if args->>'checked' is distinct from 'on' then raise exception 'Confirm the route checks';end if;
   select * into j from jsonb_populate_record(null::public.jobs,c.payload);
   select least(now()+interval '30 days',min(expiry+1)::timestamptz) into deadline from public.vacancy_files where case_id=cid;
   insert into public.jobs(employer_id,slug,employer_name,title,category,country,location,employment_type,positions,salary_min,salary_max,salary_currency,salary_period,description,requirements,accommodation,application_instructions,expires_at)
   values(c.owner_id,'vacancy-'||cid,j.employer_name,j.title,j.category,j.country,j.location,j.employment_type,j.positions,j.salary_min,j.salary_max,j.salary_currency,j.salary_period,j.description,j.requirements,j.accommodation,j.application_instructions,deadline) returning id into j.id;
   update public.vacancy_cases set stage='approved',job_id=j.id,note=reason where id=cid;
  else raise exception 'Unknown action';end if;
 end if;
 update public.vacancy_cases set updated_at=clock_timestamp() where id=cid;
 insert into public.verification_events(case_id,owner_id,actor,action,note) values(cid,c.owner_id,uid,op,reason);
 return cid;
end $$;
revoke all on function public.review_vacancy(text,uuid,jsonb) from public,anon;
grant execute on function public.review_vacancy(text,uuid,jsonb) to authenticated;
