# LUMA STUDIO — Digital Growth & Technology Agency Platform

Production-ready frontend (GitHub Pages) paired with a complete **Supabase** backend architecture (PostgreSQL + RLS + Edge Functions + Private Storage).

## Public & Private Pages

- **`index.html`** — Flagship Homepage (*We Build Digital Experiences That Drive Growth.*), lazy-loaded interactive 3D hero, 6-industry selector, transparent Lead Projector, Why Choose Luma, 4-Step Process, Technology Capabilities, and featured Concept Studies.
- **`services.html`** — Complete 12-capability service directory with interactive 3D showcase and industry adaptation.
- **`portfolio.html`** — Internal Concept Case Studies with full architecture breakdowns (explicitly labelled as concept projects; zero fabricated claims).
- **`packages.html`** — Transparent Lead Projector (**Low / Expected / High** scenarios, separate ad spend vs. agency fees) + 3 packages (**Starter**, **Growth**, **Complete Partner**) with explicit inclusions, exclusions, additional charges, and reporting cadence.
- **`contact.html`** — Real backend-connected lead enquiry form (`submit-lead` Edge Function) with validation, honeypot spam guard, rate limiting, duplicate detection, privacy consent, and verified `LUMA-…` enquiry reference IDs.
- **`privacy.html`** — Privacy Policy detailing enquiry handling, authenticated portal security, private storage, and privacy-first analytics.
- **`client-dashboard.html`** (`noindex, nofollow`) — Strictly separated **Demo Mode** (clearly labelled illustrative) and **Authentic Client Mode** (Supabase Auth + SHA-256 hashed access keys, server-verified metrics with `Data unavailable` fallback, persisted approvals, and 60-second signed private file URLs).
- **`admin.html`** (`noindex, nofollow`) — Restricted Agency Administrator Console protected by Supabase Auth + `agency_admins` RLS for lead triage, minting hashed client access keys, reviewing approvals, and uploading confidential files.

## Quick Commands

```bash
npm test   # Run automated security, SEO, link, calculator & SQL integrity tests
npm run dev
```

See [`docs/SETUP_AND_DEPLOYMENT.md`](docs/SETUP_AND_DEPLOYMENT.md) for Supabase database, Edge Function, and security deployment instructions.