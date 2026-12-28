-- Create only the signed-in user's first marketplace profile.
create function public.finish_google_profile(kind text, display_name text, business_country text, accepted boolean)
returns void language plpgsql security definer set search_path='' as $$
declare
  uid uuid := auth.uid();
  address text;
begin
  select u.email into address from auth.users u
    where u.id=uid and u.email_confirmed_at is not null
    and exists(select 1 from auth.identities i where i.user_id=u.id and i.provider='google')
    for update;
  if address is null or accepted is not true then raise exception 'Verified account and consent required'; end if;
  if exists(select 1 from public.worker_profiles where user_id=uid)
     or exists(select 1 from public.employers where user_id=uid) then return; end if;
  if nullif(trim(display_name),'') is null then raise exception 'Name required'; end if;
  if kind='worker' then
    insert into public.worker_private_profiles(user_id,full_name,contact_email)
      values(uid,left(trim(display_name),160),address);
    insert into public.worker_profiles(user_id) values(uid);
  elsif kind='employer' and length(trim(business_country))>=2 and length(trim(display_name))>=2 then
    insert into public.employers(user_id,company_name,country,contact_email)
      values(uid,left(trim(display_name),160),left(trim(business_country),80),address);
    insert into public.employer_reviews(user_id) values(uid);
  else raise exception 'Invalid account details'; end if;
end;
$$;
revoke all on function public.finish_google_profile(text,text,text,boolean) from public, anon;
grant execute on function public.finish_google_profile(text,text,text,boolean) to authenticated;
