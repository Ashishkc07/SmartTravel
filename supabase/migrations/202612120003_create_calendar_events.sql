-- Smart Travel Nepali Calendar Community Events
-- Run this migration in Supabase SQL Editor after 202612090002_create_immigration_articles.sql.
create table if not exists public.calendar_events (
  id uuid primary key default gen_random_uuid(),
  bs_year integer not null check (bs_year >= 1975 and bs_year <= 2099),
  bs_month integer not null check (bs_month >= 1 and bs_month <= 12),
  bs_day integer not null check (bs_day >= 1 and bs_day <= 32),
  bs_date text not null,
  ad_date date not null,
  category text not null check (category in (
    'Community Event',
    'Cultural Program',
    'Public Holiday Notice',
    'Travel / Office Notice'
  )),
  title jsonb not null default '{}'::jsonb,
  description jsonb not null default '{}'::jsonb,
  verification_status text not null default 'verified' check (verification_status in ('verified', 'provisional')),
  source_name text not null default 'Smart Travel Lisbon Community Desk',
  source_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists calendar_events_public_idx
  on public.calendar_events (is_published, bs_year, bs_month, ad_date);

alter table public.calendar_events enable row level security;

grant select on public.calendar_events to anon, authenticated;
grant insert, update, delete on public.calendar_events to authenticated;

drop policy if exists "Public can read published calendar events" on public.calendar_events;
create policy "Public can read published calendar events"
  on public.calendar_events for select to anon, authenticated
  using (is_published = true);

drop policy if exists "Owner can read all calendar events" on public.calendar_events;
create policy "Owner can read all calendar events"
  on public.calendar_events for select to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com');

drop policy if exists "Owner can create calendar events" on public.calendar_events;
create policy "Owner can create calendar events"
  on public.calendar_events for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com'
    and (created_by is null or created_by = auth.uid())
    and (updated_by is null or updated_by = auth.uid()));

drop policy if exists "Owner can update calendar events" on public.calendar_events;
create policy "Owner can update calendar events"
  on public.calendar_events for update to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com'
    and (updated_by is null or updated_by = auth.uid()));

drop policy if exists "Owner can delete calendar events" on public.calendar_events;
create policy "Owner can delete calendar events"
  on public.calendar_events for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com');

create or replace function public.set_calendar_event_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists calendar_events_updated_at on public.calendar_events;
create trigger calendar_events_updated_at
before update on public.calendar_events
for each row execute function public.set_calendar_event_updated_at();
