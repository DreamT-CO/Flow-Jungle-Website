-- FLOW Jungle Residency — initial schema
-- Run this against a fresh Supabase project (SQL Editor → New query → Run).

-- Profiles --------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role text not null default 'viewer' check (role in ('admin', 'viewer')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles: admins read all" on public.profiles;
create policy "profiles: admins read all"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

drop policy if exists "profiles: admins update" on public.profiles;
create policy "profiles: admins update"
  on public.profiles for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Auto-create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Site content (editable text) ------------------------------------------------
create table if not exists public.site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_content enable row level security;

drop policy if exists "site_content: public read" on public.site_content;
create policy "site_content: public read"
  on public.site_content for select
  using (true);

drop policy if exists "site_content: admin write" on public.site_content;
create policy "site_content: admin write"
  on public.site_content for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Media (editable photos) -----------------------------------------------------
create table if not exists public.media (
  key text primary key,
  url text not null,
  alt text not null default '',
  storage_path text,
  updated_at timestamptz not null default now()
);

alter table public.media enable row level security;

drop policy if exists "media: public read" on public.media;
create policy "media: public read"
  on public.media for select
  using (true);

drop policy if exists "media: admin write" on public.media;
create policy "media: admin write"
  on public.media for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Retreats --------------------------------------------------------------------
create table if not exists public.retreats (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  dates text not null,
  duration text not null,
  focus text not null,
  spots integer not null default 0,
  total integer not null default 0,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.retreats enable row level security;

drop policy if exists "retreats: public read" on public.retreats;
create policy "retreats: public read"
  on public.retreats for select
  using (true);

drop policy if exists "retreats: admin write" on public.retreats;
create policy "retreats: admin write"
  on public.retreats for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Bookings --------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  check_in date not null,
  check_out date not null,
  guests integer not null default 1,
  message text default '',
  status text not null default 'new' check (status in ('new','reviewing','confirmed','declined')),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

drop policy if exists "bookings: public insert" on public.bookings;
create policy "bookings: public insert"
  on public.bookings for insert
  with check (true);

drop policy if exists "bookings: admin read" on public.bookings;
create policy "bookings: admin read"
  on public.bookings for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

drop policy if exists "bookings: admin update" on public.bookings;
create policy "bookings: admin update"
  on public.bookings for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Storage bucket for uploaded photos ------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

drop policy if exists "site-media: public read" on storage.objects;
create policy "site-media: public read"
  on storage.objects for select
  using (bucket_id = 'site-media');

drop policy if exists "site-media: admin write" on storage.objects;
create policy "site-media: admin write"
  on storage.objects for all
  using (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  )
  with check (
    bucket_id = 'site-media'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Promote an admin (run AFTER signing up that email at /admin/login):
-- update public.profiles set role = 'admin' where email = 'you@example.com';
