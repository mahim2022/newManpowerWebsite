create function private.guard_introduction_consent() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' and (new.worker_consent is not null or new.worker_consented_at is not null or new.team_status <> 'awaiting_worker') then
    raise exception 'New introductions must await worker consent';
  end if;
  if new.team_status in ('connecting','complete') and new.worker_consent is not true then
    if tg_op = 'UPDATE' and old.team_status = 'connecting' and new.team_status = 'connecting' and old.worker_consent is true then
      new.team_status := 'awaiting_worker';
    else
      raise exception 'Worker consent required';
    end if;
  end if;
  return new;
end $$;
revoke all on function private.guard_introduction_consent() from public, anon, authenticated;
create trigger validate_introduction_consent before insert or update on public.introduction_requests
for each row execute function private.guard_introduction_consent();
