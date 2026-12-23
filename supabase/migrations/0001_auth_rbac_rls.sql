create type public.app_role as enum ('member','admin','ceo');
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role public.app_role not null default 'member',
  created_at timestamptz not null default now()
);
create table public.security_events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  event text not null, ip inet, metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.security_events enable row level security;
create or replace function public.current_role() returns public.app_role
language sql stable security definer set search_path = public as
$$ select role from public.profiles where id = auth.uid() $$;
-- users read own profile; admin/ceo read all
create policy profiles_select on public.profiles for select
  using (id = auth.uid() or public.current_role() in ('admin','ceo'));
-- no client inserts/updates of role: only service-role / CEO via server action.
-- (No insert/update/delete policies = denied for anon/authenticated; service_role bypasses RLS.)
create policy security_events_select on public.security_events for select
  using (public.current_role() in ('admin','ceo'));
-- new user -> member profile; owner email promoted manually once by service role (see README)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin insert into public.profiles(id,email) values (new.id,new.email) on conflict (id) do nothing; return new; end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
