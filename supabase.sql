-- Supabase SQL Editor에서 1회 실행. 기존 프로젝트와 충돌하지 않는지 확인하세요.
create table if not exists public.gaiden_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.gaiden_admins enable row level security;
revoke all on public.gaiden_admins from anon, authenticated;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.gaiden_admins where user_id = auth.uid()); $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  title text not null,
  teaser text not null default '',
  body text not null,
  start_date date,
  end_date date,
  status text not null default 'draft' check (status in ('draft','published','closed')),
  updated_at timestamptz not null default now(),
  check (start_date is null or end_date is null or start_date <= end_date)
);
alter table public.missions enable row level security;
revoke all on public.missions from anon, authenticated;
grant select on public.missions to anon, authenticated;
grant insert, update on public.missions to authenticated;
drop policy if exists "gaiden_read" on public.missions;
create policy "gaiden_read" on public.missions for select to anon, authenticated
using (status in ('published','closed') or public.is_admin());
drop policy if exists "gaiden_insert" on public.missions;
create policy "gaiden_insert" on public.missions for insert to authenticated
with check (public.is_admin());
drop policy if exists "gaiden_update" on public.missions;
create policy "gaiden_update" on public.missions for update to authenticated
using (public.is_admin()) with check (public.is_admin());
-- Authentication > Users에서 계정을 만든 후, 실제 UUID를 넣어 별도로 실행:
-- insert into public.gaiden_admins(user_id) values ('관리자-UUID');
