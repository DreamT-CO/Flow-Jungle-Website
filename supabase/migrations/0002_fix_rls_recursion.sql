-- Fix: the RLS policies in 0001 query public.profiles from inside policies
-- ON public.profiles, which Postgres detects as infinite recursion.
--
-- Solution: a SECURITY DEFINER function that checks admin role. It runs as the
-- function owner (postgres), bypassing RLS, so it can read profiles without
-- re-triggering the policy.
--
-- Run this once against the same Supabase project where 0001 was applied.

-- Helper function -------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- profiles --------------------------------------------------------------------
drop policy if exists "profiles: read own" on public.profiles;
drop policy if exists "profiles: admins read all" on public.profiles;
drop policy if exists "profiles: admins update" on public.profiles;

create policy "profiles: read own or admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "profiles: admins update"
  on public.profiles for update
  using (public.is_admin());

create policy "profiles: admins insert"
  on public.profiles for insert
  with check (public.is_admin());

create policy "profiles: admins delete"
  on public.profiles for delete
  using (public.is_admin());

-- site_content ----------------------------------------------------------------
drop policy if exists "site_content: admin write" on public.site_content;
create policy "site_content: admin write"
  on public.site_content for all
  using (public.is_admin())
  with check (public.is_admin());

-- media -----------------------------------------------------------------------
drop policy if exists "media: admin write" on public.media;
create policy "media: admin write"
  on public.media for all
  using (public.is_admin())
  with check (public.is_admin());

-- retreats --------------------------------------------------------------------
drop policy if exists "retreats: admin write" on public.retreats;
create policy "retreats: admin write"
  on public.retreats for all
  using (public.is_admin())
  with check (public.is_admin());

-- bookings --------------------------------------------------------------------
drop policy if exists "bookings: admin read" on public.bookings;
drop policy if exists "bookings: admin update" on public.bookings;

create policy "bookings: admin read"
  on public.bookings for select
  using (public.is_admin());

create policy "bookings: admin update"
  on public.bookings for update
  using (public.is_admin());

-- storage.objects for site-media bucket ---------------------------------------
drop policy if exists "site-media: admin write" on storage.objects;
create policy "site-media: admin write"
  on storage.objects for all
  using (bucket_id = 'site-media' and public.is_admin())
  with check (bucket_id = 'site-media' and public.is_admin());
