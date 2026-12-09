-- Smart Travel Portugal Immigration Hub
-- Run this migration in Supabase SQL Editor after the exchange-rate migration.
create table if not exists public.immigration_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null check (category in ('AIMA updates','Residence renewal','Family reunification','Residence permits','Visas','Documents and fees','Appointments','Other')),
  title jsonb not null default '{}'::jsonb,
  excerpt jsonb not null default '{}'::jsonb,
  content jsonb not null default '{}'::jsonb,
  source_name text not null,
  source_url text not null,
  published_at timestamptz,
  last_verified_at date not null,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists immigration_articles_public_idx
  on public.immigration_articles (is_published, published_at desc);

alter table public.immigration_articles enable row level security;

grant select on public.immigration_articles to anon, authenticated;
grant insert, update, delete on public.immigration_articles to authenticated;

drop policy if exists "Public can read published immigration articles" on public.immigration_articles;
create policy "Public can read published immigration articles"
  on public.immigration_articles for select to anon, authenticated
  using (is_published = true);

drop policy if exists "Owner can read all immigration articles" on public.immigration_articles;
create policy "Owner can read all immigration articles"
  on public.immigration_articles for select to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com');

drop policy if exists "Owner can create immigration articles" on public.immigration_articles;
create policy "Owner can create immigration articles"
  on public.immigration_articles for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com'
    and (created_by is null or created_by = auth.uid())
    and (updated_by is null or updated_by = auth.uid()));

drop policy if exists "Owner can update immigration articles" on public.immigration_articles;
create policy "Owner can update immigration articles"
  on public.immigration_articles for update to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com'
    and (updated_by is null or updated_by = auth.uid()));

drop policy if exists "Owner can delete immigration articles" on public.immigration_articles;
create policy "Owner can delete immigration articles"
  on public.immigration_articles for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'ashishkc507@gmail.com');

create or replace function public.set_immigration_article_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  if new.is_published = true and old.is_published is distinct from true and new.published_at is null then
    new.published_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists immigration_articles_updated_at on public.immigration_articles;
create trigger immigration_articles_updated_at
before update on public.immigration_articles
for each row execute function public.set_immigration_article_updated_at();
