# Rehsa — Cloud Deploy (Vercel + Neon)

**This folder is tailored for Vercel.** It uses **PostgreSQL (Neon)** and runs migrations during build via `vercel-build`.

## Deploy from your phone (no laptop needed)

### 1) Put this code on GitHub
- Open https://github.com on your phone → **+** → **New repository** → name it `rehsa` → Create.
- Tap **Add file** → **Upload files** → upload all files from this zip (or upload the zip then use GitHub Mobile to extract & commit).

### 2) Create a Postgres DB (Neon)
- Go to https://neon.tech → **Sign up** (Google is fine) → **New Project** → copy the **Postgres connection string**.
  - It looks like: `postgresql://user:pass@ep-xxxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require`

### 3) Deploy on Vercel
- Go to https://vercel.com → **New Project** → **Import Git Repository** → choose your `rehsa` repo.
- In **Environment Variables**, add:
  - `DATABASE_URL` → paste your Neon connection string
  - `ADMIN_PASSWORD` → choose a strong password
  - (optional) `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` → for the `/map` page
  - (optional) `NEXT_PUBLIC_SITE_URL` → your final domain, or leave as default
  - Payments (sandbox for now):
    - `JAZZCASH_MERCHANT_ID`, `JAZZCASH_PASSWORD`, `JAZZCASH_INTEGRITY_SALT`, `JAZZCASH_RETURN_URL`
    - `PAYFAST_MERCHANT_ID`, `PAYFAST_MERCHANT_PASSWORD`, `PAYFAST_SALT`, `PAYFAST_RETURN_URL`, `PAYFAST_NOTIFY_URL`
- In **Build & Output Settings**:
  - **Build Command**: `npm run vercel-build`
  - **Output**: (leave default)

Deploy. Vercel will:
- install deps
- run `prisma generate`
- run `prisma migrate deploy` (creates DB tables on Neon)
- build Next.js and go live

### 4) Visit your live site
- Vercel gives you a URL like `https://rehsa-yourname.vercel.app`
- Open it on your phone 👌

## Notes
- Admin at `/admin/login` (use the password you set)
- KYC at `/kyc`
- Plans at `/plans` → test **JazzCash/PayFast** sandbox flow
- Lister Portal at `/lister/login` (after you mark a purchase paid in Admin to issue a code)
- For production, later switch payments to **live** credentials

— Prepared 2025-08-16
