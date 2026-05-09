# OwnDates MVP

Frontend-only MVP for `owndates.com` built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Homepage (`/`)
  - Hero section
  - CTA to claim page
  - Recently claimed dates table with demo data
  - OpenGraph metadata
- Claim page (`/claim`)
  - Date picker, nickname, and message inputs
  - Fake success state on submit
  - Link to a demo claimed date after success
  - TODO hooks for Stripe and Supabase integration
- Date detail page (`/date/[date]`)
  - Date, event title, owner, message, claim number
  - "On this day" demo events card
  - OpenGraph metadata per date

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Deployment (Vercel)

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, click **Add New Project** and import the repository.
3. Keep defaults:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Click **Deploy**.
5. After deploy, verify:
   - `/`
   - `/claim`
   - `/date/1776-07-04`
   - `/date/1969-07-20`
   - `/date/2001-09-11`

## Notes

- This is a frontend MVP using local demo data in `data/dates.ts`.
- No Stripe, Supabase, authentication, or backend logic is included yet.
- Search for `TODO:` comments to find integration points.