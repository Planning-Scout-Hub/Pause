-- PausKIT daily push notifications.
-- Subscriptions are only reachable through these functions (RLS on, no policies),
-- so nobody can list other people's subscriptions with the public key.
-- push_due / push_mark need the job token, which only the GitHub Action knows.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.push_subscriptions (
  endpoint   text primary key,
  p256dh     text not null,
  auth       text not null,
  tz         text not null default 'UTC',
  hour       int  not null default 8 check (hour between 0 and 23),
  last_sent  date,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;

create table if not exists public.push_job (id int primary key default 1 check (id = 1), token_hash text not null);
alter table public.push_job enable row level security;
insert into public.push_job (id, token_hash)
values (1, 'c74ef0908622a89c8ebe786cca0b50ee480a8734927dd1fcc7ad7d13728614ad')
on conflict (id) do update set token_hash = excluded.token_hash;

create or replace function public.push_subscribe(p_endpoint text, p_p256dh text, p_auth text, p_tz text, p_hour int)
returns void language plpgsql security definer set search_path = public as $$
declare z text := coalesce(nullif(p_tz, ''), 'UTC'); loc timestamp;
begin
  if p_endpoint !~ '^https://' or length(p_endpoint) > 1000 or length(p_p256dh) > 200 or length(p_auth) > 100 then
    raise exception 'bad subscription';
  end if;
  if not exists (select 1 from pg_timezone_names where name = z) then z := 'UTC'; end if;
  p_hour := greatest(0, least(23, coalesce(p_hour, 8)));
  loc := now() at time zone z;
  insert into push_subscriptions (endpoint, p256dh, auth, tz, hour, last_sent)
  values (p_endpoint, p_p256dh, p_auth, z, p_hour,
          case when extract(hour from loc) >= p_hour then loc::date end)  -- time already passed today: start tomorrow
  on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth, tz = excluded.tz,
    hour = excluded.hour, last_sent = excluded.last_sent;
end $$;

create or replace function public.push_unsubscribe(p_endpoint text)
returns void language sql security definer set search_path = public as $$
  delete from push_subscriptions where endpoint = p_endpoint;
$$;

create or replace function public.push_ok(p_token text) returns boolean
language sql security definer set search_path = public as $$
  select exists (select 1 from push_job where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex'));
$$;

create or replace function public.push_due(p_token text)
returns table (endpoint text, p256dh text, auth text, local_date date, local_dow int)
language plpgsql security definer set search_path = public as $$
begin
  if not push_ok(p_token) then raise exception 'not allowed'; end if;
  return query
    select s.endpoint, s.p256dh, s.auth, (now() at time zone s.tz)::date,
           extract(isodow from now() at time zone s.tz)::int
    from push_subscriptions s
    where extract(hour from now() at time zone s.tz) >= s.hour
      and (s.last_sent is null or s.last_sent < (now() at time zone s.tz)::date);
end $$;

create or replace function public.push_mark(p_token text, p_endpoint text, p_date date, p_gone boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not push_ok(p_token) then raise exception 'not allowed'; end if;
  if p_gone then delete from push_subscriptions where endpoint = p_endpoint;
  else update push_subscriptions set last_sent = p_date where endpoint = p_endpoint; end if;
end $$;

revoke all on function public.push_ok(text) from public, anon, authenticated;
grant execute on function public.push_subscribe(text, text, text, text, int) to anon, authenticated;
grant execute on function public.push_unsubscribe(text) to anon, authenticated;
grant execute on function public.push_due(text) to anon;
grant execute on function public.push_mark(text, text, date, boolean) to anon;
