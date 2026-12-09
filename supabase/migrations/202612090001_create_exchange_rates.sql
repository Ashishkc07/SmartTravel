-- Smart Travel exchange rate system
-- Run in Supabase SQL Editor. The owner account must be created separately in Supabase Auth.
create table if not exists public.exchange_rates (
  id uuid primary key default gen_random_uuid(),
  destination_country text not null check (destination_country in ('Nepal','India','Pakistan','Bangladesh','United States','United Kingdom')),
  payout_currency text not null check (payout_currency in ('NPR','INR','PKR','BDT','USD','GBP')),
  sending_currency text not null default 'EUR' check (sending_currency = 'EUR'),
  exchange_rate numeric(18,6) not null check (exchange_rate > 0),
  fee numeric(12,2) check (fee is null or fee >= 0),
  minimum_amount numeric(12,2) check (minimum_amount is null or minimum_amount >= 0),
  maximum_amount numeric(12,2) check (maximum_amount is null or maximum_amount >= 0),
  payment_method text,
  delivery_method text,
  is_published boolean not null default false,
  valid_until timestamptz not null,
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint amount_range_valid check (minimum_amount is null or maximum_amount is null or maximum_amount >= minimum_amount)
);

create table if not exists public.rate_change_log (
  id bigint generated always as identity primary key,
  rate_id uuid not null,
  action text not null,
  old_record jsonb,
  new_record jsonb,
  changed_by uuid,
  changed_at timestamptz not null default now()
);

create or replace function public.set_exchange_rate_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists exchange_rates_updated_at on public.exchange_rates;
create trigger exchange_rates_updated_at before update on public.exchange_rates
for each row execute function public.set_exchange_rate_updated_at();

create or replace function public.log_exchange_rate_change()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if TG_OP = 'INSERT' then
    insert into public.rate_change_log(rate_id,action,new_record,changed_by) values(new.id,'INSERT',to_jsonb(new),auth.uid()); return new;
  elsif TG_OP = 'UPDATE' then
    insert into public.rate_change_log(rate_id,action,old_record,new_record,changed_by) values(new.id,'UPDATE',to_jsonb(old),to_jsonb(new),auth.uid()); return new;
  elsif TG_OP = 'DELETE' then
    insert into public.rate_change_log(rate_id,action,old_record,changed_by) values(old.id,'DELETE',to_jsonb(old),auth.uid()); return old;
  end if;
  return null;
end; $$;
drop trigger if exists exchange_rates_audit on public.exchange_rates;
create trigger exchange_rates_audit after insert or update or delete on public.exchange_rates
for each row execute function public.log_exchange_rate_change();

alter table public.exchange_rates enable row level security;
alter table public.rate_change_log enable row level security;
revoke all on public.exchange_rates from anon, authenticated;
revoke all on public.rate_change_log from anon, authenticated;
grant select on public.exchange_rates to anon, authenticated;
grant insert, update on public.exchange_rates to authenticated;
grant select on public.rate_change_log to authenticated;

-- Drop existing policies first so this script can be safely re-run.
drop policy if exists "Public can read current published rates" on public.exchange_rates;
drop policy if exists "Owner can read all exchange rates" on public.exchange_rates;
drop policy if exists "Owner can insert exchange rates" on public.exchange_rates;
drop policy if exists "Owner can update exchange rates" on public.exchange_rates;
drop policy if exists "Owner can read rate change log" on public.rate_change_log;

create policy "Public can read current published rates" on public.exchange_rates
for select to anon, authenticated using (is_published = true and valid_until > now());
create policy "Owner can read all exchange rates" on public.exchange_rates
for select to authenticated using ((select auth.jwt()->>'email') = 'ashishkc507@gmail.com');
create policy "Owner can insert exchange rates" on public.exchange_rates
for insert to authenticated with check (
  (select auth.jwt()->>'email') = 'ashishkc507@gmail.com'
  and (updated_by is null or updated_by = (select auth.uid()))
);
create policy "Owner can update exchange rates" on public.exchange_rates
for update to authenticated using ((select auth.jwt()->>'email') = 'ashishkc507@gmail.com')
with check (
  (select auth.jwt()->>'email') = 'ashishkc507@gmail.com'
  and (updated_by is null or updated_by = (select auth.uid()))
);
create policy "Owner can read rate change log" on public.rate_change_log
for select to authenticated using ((select auth.jwt()->>'email') = 'ashishkc507@gmail.com');

-- No delete permission is granted through the client API. Retain history for accountability.
