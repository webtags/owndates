# OwnDates MVP

OwnDates is a Next.js MVP where users can claim a date for EUR 1 through Stripe. A claim is saved to Supabase only after successful payment via Stripe webhook.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Stripe Checkout + Webhooks
- Supabase (Postgres)

## Environment Variables

Copy `.env.example` to `.env.local` and fill values:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
SITE_URL=https://owndates.com
```

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor in Supabase.
3. Run the SQL from [supabase-schema.sql](./supabase-schema.sql).

SQL used:

```sql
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
```

## Stripe Setup

1. Create a Stripe account and get your API keys.
2. Add `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to env vars.
3. Configure webhook endpoint:
   - Production: `https://owndates.com/api/stripe/webhook`
   - Local (Stripe CLI): `http://localhost:3000/api/stripe/webhook`
4. Subscribe webhook to `checkout.session.completed`.
5. Add the webhook signing secret to `STRIPE_WEBHOOK_SECRET`.

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## How Claim Flow Works

1. User submits `/claim` form.
2. `POST /api/create-checkout-session` creates Stripe Checkout session for EUR 1.
3. Date + nickname + country + message are passed as Stripe metadata.
4. Stripe redirects to `/success?session_id=...` after payment.
5. Stripe webhook `POST /api/stripe/webhook` listens for `checkout.session.completed`.
6. Webhook inserts claim into Supabase only if date is not already claimed.

## Date Pages

- `/date/[date]` loads real claim from Supabase first.
- If no real claim exists, it falls back to local demo data.

## Deploy to Vercel

1. Push project to GitHub.
2. In Vercel, import repository.
3. Add all environment variables in Vercel Project Settings -> Environment Variables.
4. Deploy.

To redeploy after changes:

1. Push changes to `main`.
2. Vercel redeploys automatically.
3. Or trigger redeploy from Vercel dashboard.