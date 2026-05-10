create extension if not exists pgcrypto;

create table if not exists public.claims (
  id uuid primary key default gen_random_uuid(),
  date text unique not null,
  owner_name text not null,
  message text,
  country text,
  claim_number bigint unique,
  stripe_session_id text unique,
  created_at timestamp with time zone default now()
);

create index if not exists claims_date_idx on public.claims(date);
create index if not exists claims_claim_number_idx on public.claims(claim_number);