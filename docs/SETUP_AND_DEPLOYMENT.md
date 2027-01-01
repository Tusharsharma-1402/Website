# LUMA STUDIO — Backend Setup, Database, Security & Deployment Guide

This guide covers provisioning Supabase so that real lead persistence, authenticated client dashboards, deliverable approvals, private file vaults, and the agency admin console run in production alongside GitHub Pages hosting.

## 1. Architecture Overview

- **Frontend Hosting:** Static HTML5 / Vanilla CSS / ES Modules / lazy-loaded Three.js on GitHub Pages (`https://tusharsharma-1402.github.io/Website/`).
- **Database & Auth:** Supabase PostgreSQL with strict Row Level Security (`supabase/migrations/001_initial_schema.sql`).
- **Private File Vault:** Private Supabase Storage bucket `client-files` (`supabase/migrations/002_storage_policies.sql`) served exclusively through 60-second server-generated signed URLs.
- **Serverless APIs (Deno Edge Functions):**
  - `supabase/functions/submit-lead/index.ts` — Validated lead intake, honeypot, IP rate limiting, duplicate detection, unique `LUMA-YYYYMMDD-XXXXX` reference ID.
  - `supabase/functions/client-portal/index.ts` — Server-side JWT & SHA-256 hashed access-key verification, client-isolated data fetch, persisted approvals, signed private file URLs.
  - `supabase/functions/admin-actions/index.ts` — Admin-verified client access key minting (stores SHA-256 hash only), key revocation, and scoped private Storage uploads.

## 2. Database & Storage Provisioning

1. Create a Supabase project at https://supabase.com.
2. Install the Supabase CLI locally and link your project:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```
3. Push both SQL migrations:
   ```bash
   supabase db push
   ```
   This creates all 11 tables, constraints, indexes, triggers, RLS policies, and the private `client-files` storage bucket.
4. Create your first Agency Administrator account in **Supabase Dashboard → Authentication → Users**, then insert their UUID into `public.agency_admins`:
   ```sql
   insert into public.agency_admins (user_id, email, full_name, role)
   values ('YOUR-AUTH-USER-UUID', 'admin@lumastudio.co', 'Tushar Sharma', 'owner');
   ```

## 3. Deploy Edge Functions & Configure Server Secrets

Set server-only secrets (NEVER commit these values to Git or place them in frontend code):

```bash
supabase secrets set \
  ALLOWED_ORIGINS="https://tusharsharma-1402.github.io,http://localhost:4173" \
  LEAD_RATE_LIMIT_MAX_PER_HOUR="5" \
  ADMIN_NOTIFICATION_EMAIL="hello@lumastudio.co" \
  ADMIN_NOTIFICATION_WEBHOOK_URL=""
```

(`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are automatically injected by Supabase into Edge Functions.)

Deploy all three Edge Functions:

```bash
supabase functions deploy submit-lead --no-verify-jwt
supabase functions deploy client-portal --no-verify-jwt
supabase functions deploy admin-actions
```

## 4. Connect Frontend Public Config

Edit `js/config.js` (public values only — safe in browser):

- `supabaseUrl`: Your `https://<project-ref>.supabase.co` URL.
- `supabaseAnonKey`: Your public `anon` key (protected by PostgreSQL RLS).
- `whatsappNumber`: International digits only (e.g. `919876543210`) to activate WhatsApp CTAs.
- `strategyCallUrl`: Your Cal.com / Calendly HTTPS booking URL.

Commit and push to `main` — GitHub Pages automatically redeploys.

## 5. Production Launch Checklist

- [ ] Run `npm test` locally and confirm all automated checks pass.
- [ ] Run `supabase db push` and confirm RLS is enabled on all 11 tables.
- [ ] Verify `client-files` storage bucket has `public = false`.
- [ ] Insert your real admin UUID into `public.agency_admins`.
- [ ] Deploy `submit-lead`, `client-portal`, and `admin-actions` Edge Functions.
- [ ] Set `supabaseUrl`, `supabaseAnonKey`, `whatsappNumber`, and `strategyCallUrl` in `js/config.js`.
- [ ] Submit a real test enquiry on `contact.html` and confirm it appears in `admin.html` with a `LUMA-...` reference ID.
- [ ] Create two test clients, verify Client A cannot query Client B's tasks, approvals, metrics, or files.
- [ ] Test uploading a PDF in `admin.html` and downloading it via temporary signed URL in `client-dashboard.html`.
- [ ] Verify `client-dashboard.html` and `admin.html` return `<meta name="robots" content="noindex, nofollow" />`.
- [ ] Submit `https://tusharsharma-1402.github.io/Website/sitemap.xml` in Google Search Console.
