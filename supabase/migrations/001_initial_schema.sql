-- ==============================================================================
-- LUMA STUDIO — Production PostgreSQL Schema & Row Level Security (Migration 001)
-- Tables:
--   1. agency_admins         6. project_tasks
--   2. leads                 7. campaign_metrics
--   3. clients               8. client_approvals
--   4. client_access_tokens  9. client_files
--   5. projects             10. reports
--                           11. notifications
-- ==============================================================================

create extension if not exists "pgcrypto";

-- Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ==============================================================================
-- 1. AGENCY ADMINISTRATORS
-- ==============================================================================
create table if not exists public.agency_admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role text not null default 'admin' check (role in ('owner', 'admin', 'manager')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_agency_admins_updated_at
  before update on public.agency_admins
  for each row execute function public.set_updated_at();

-- Helper function for RLS: checks whether the authenticated user is an active agency admin
create or replace function public.is_agency_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.agency_admins a
    where a.user_id = auth.uid()
      and a.is_active = true
  );
$$;

-- ==============================================================================
-- 2. LEADS (Public Contact & Quotation Enquiries — inserted ONLY via Edge Function)
-- ==============================================================================
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  enquiry_ref text not null unique,
  full_name text not null check (char_length(full_name) between 2 and 120),
  business_name text not null check (char_length(business_name) between 2 and 160),
  email text not null check (email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'),
  phone text,
  industry text not null check (industry in ('education', 'hospitality', 'cafes', 'healthcare', 'retail', 'architecture', 'other')),
  required_service text not null check (char_length(required_service) between 2 and 120),
  selected_package text not null default 'growth' check (selected_package in ('starter', 'growth', 'complete', 'custom')),
  estimated_budget numeric(12, 2) check (estimated_budget is null or estimated_budget >= 0),
  budget_currency text not null default 'INR' check (budget_currency in ('INR', 'USD')),
  project_details text not null default '' check (char_length(project_details) <= 4000),
  privacy_consent boolean not null check (privacy_consent = true),
  consent_timestamp timestamptz not null default timezone('utc', now()),
  source_page text not null default 'contact.html',
  ip_hash text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'proposal_sent', 'won', 'archived')),
  admin_notes text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_email_created on public.leads (lower(email), created_at desc);
create index if not exists idx_leads_ip_hash_created on public.leads (ip_hash, created_at desc);
create index if not exists idx_leads_status on public.leads (status);

create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- ==============================================================================
-- 3. CLIENTS (Authenticated Client Organisations)
-- ==============================================================================
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  business_name text not null check (char_length(business_name) between 2 and 160),
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  contact_email text not null unique,
  contact_phone text,
  industry text not null check (industry in ('education', 'hospitality', 'cafes', 'healthcare', 'retail', 'architecture', 'other')),
  active_package text not null default 'growth' check (active_package in ('starter', 'growth', 'complete', 'custom')),
  monthly_ad_budget numeric(12, 2) check (monthly_ad_budget is null or monthly_ad_budget >= 0),
  currency text not null default 'INR' check (currency in ('INR', 'USD')),
  status text not null default 'active' check (status in ('onboarding', 'active', 'paused', 'completed')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_clients_auth_user_id on public.clients (auth_user_id);

create trigger trg_clients_updated_at
  before update on public.clients
  for each row execute function public.set_updated_at();

-- Helper function: checks if authenticated user owns a given client_id
create or replace function public.is_client_owner(target_client_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.clients c
    where c.id = target_client_id
      and c.auth_user_id = auth.uid()
  );
$$;

-- ==============================================================================
-- 4. CLIENT ACCESS TOKENS (Stores SHA-256 hash ONLY — never raw tokens)
-- ==============================================================================
create table if not exists public.client_access_tokens (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  token_hash text not null unique check (char_length(token_hash) = 64),
  label text not null default 'Client Portal Link',
  expires_at timestamptz not null,
  revoked_at timestamptz,
  last_used_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_client_tokens_client_id on public.client_access_tokens (client_id);
create index if not exists idx_client_tokens_hash on public.client_access_tokens (token_hash);

-- ==============================================================================
-- 5. PROJECTS
-- ==============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 180),
  package_tier text not null check (package_tier in ('starter', 'growth', 'complete', 'custom')),
  status text not null default 'in_progress' check (status in ('planning', 'in_progress', 'review', 'launched', 'maintenance', 'completed')),
  start_date date,
  target_launch_date date,
  staging_url text,
  production_url text,
  summary text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_projects_client_id on public.projects (client_id);

create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ==============================================================================
-- 6. PROJECT TASKS & DELIVERABLES
-- ==============================================================================
create table if not exists public.project_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 200),
  phase text not null default 'Delivery',
  description text not null default '',
  status text not null default 'scheduled' check (status in ('scheduled', 'in_progress', 'review', 'completed')),
  sort_order integer not null default 0,
  due_date date,
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_project_tasks_project on public.project_tasks (project_id, sort_order);
create index if not exists idx_project_tasks_client on public.project_tasks (client_id);

create trigger trg_project_tasks_updated_at
  before update on public.project_tasks
  for each row execute function public.set_updated_at();

-- ==============================================================================
-- 7. CAMPAIGN METRICS (Verified Performance Data ONLY — never projected/random)
-- ==============================================================================
create table if not exists public.campaign_metrics (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  period_start date not null,
  period_end date not null check (period_end >= period_start),
  channel text not null check (channel in ('google_ads', 'meta_ads', 'seo_organic', 'website_direct', 'all')),
  currency text not null default 'INR' check (currency in ('INR', 'USD')),
  actual_ad_spend numeric(12, 2) check (actual_ad_spend is null or actual_ad_spend >= 0),
  actual_leads integer check (actual_leads is null or actual_leads >= 0),
  actual_conversions integer check (actual_conversions is null or actual_conversions >= 0),
  actual_impressions integer check (actual_impressions is null or actual_impressions >= 0),
  actual_clicks integer check (actual_clicks is null or actual_clicks >= 0),
  data_source text not null default 'Verified Campaign Export',
  verified_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (client_id, period_start, period_end, channel)
);

create index if not exists idx_campaign_metrics_client_period on public.campaign_metrics (client_id, period_end desc);

create trigger trg_campaign_metrics_updated_at
  before update on public.campaign_metrics
  for each row execute function public.set_updated_at();

-- ==============================================================================
-- 8. CLIENT APPROVALS & FEEDBACK HISTORY
-- ==============================================================================
create table if not exists public.client_approvals (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 200),
  deliverable_type text not null default 'Design Review',
  description text not null default '',
  preview_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'changes_requested')),
  client_feedback text not null default '' check (char_length(client_feedback) <= 2000),
  decided_by_name text,
  decided_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_client_approvals_client on public.client_approvals (client_id, created_at desc);

create trigger trg_client_approvals_updated_at
  before update on public.client_approvals
  for each row execute function public.set_updated_at();

-- ==============================================================================
-- 9. CLIENT FILES (Metadata for private Supabase Storage bucket `client-files`)
-- ==============================================================================
create table if not exists public.client_files (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  file_name text not null check (char_length(file_name) between 1 and 240),
  storage_path text not null unique,
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes > 0 and file_size_bytes <= 26214400),
  category text not null default 'Deliverable' check (category in ('Deliverable', 'Report', 'Creative', 'Brand Asset', 'Document')),
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_client_files_client on public.client_files (client_id, created_at desc);

-- ==============================================================================
-- 10. MONTHLY REPORTS
-- ==============================================================================
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null check (char_length(title) between 2 and 200),
  reporting_month date not null,
  executive_summary text not null default '',
  file_id uuid references public.client_files(id) on delete set null,
  published_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_reports_client on public.reports (client_id, reporting_month desc);

-- ==============================================================================
-- 11. NOTIFICATIONS
-- ==============================================================================
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_type text not null check (recipient_type in ('admin', 'client')),
  client_id uuid references public.clients(id) on delete cascade,
  title text not null,
  message text not null,
  category text not null default 'system',
  is_read boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_notifications_recipient on public.notifications (recipient_type, client_id, is_read, created_at desc);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) — STRICT DEFAULT DENY + CLIENT ISOLATION
-- ==============================================================================
alter table public.agency_admins enable row level security;
alter table public.leads enable row level security;
alter table public.clients enable row level security;
alter table public.client_access_tokens enable row level security;
alter table public.projects enable row level security;
alter table public.project_tasks enable row level security;
alter table public.campaign_metrics enable row level security;
alter table public.client_approvals enable row level security;
alter table public.client_files enable row level security;
alter table public.reports enable row level security;
alter table public.notifications enable row level security;

-- agency_admins: only active admins can view themselves/team
create policy "admins_read_agency_admins" on public.agency_admins
  for select using (public.is_agency_admin() or user_id = auth.uid());

-- leads: strictly admin-only read/update/delete; public inserts go ONLY through submit-lead Edge Function (service role)
create policy "admins_all_leads" on public.leads
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

-- clients: admins manage all; authenticated client reads ONLY their own client row
create policy "admins_all_clients" on public.clients
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_profile" on public.clients
  for select using (auth_user_id = auth.uid());

-- client_access_tokens: strictly admin-only (never directly readable by clients or public)
create policy "admins_all_tokens" on public.client_access_tokens
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

-- projects: admins manage all; clients read only their own projects
create policy "admins_all_projects" on public.projects
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_projects" on public.projects
  for select using (public.is_client_owner(client_id));

-- project_tasks: admins manage all; clients read only their own tasks
create policy "admins_all_tasks" on public.project_tasks
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_tasks" on public.project_tasks
  for select using (public.is_client_owner(client_id));

-- campaign_metrics: admins manage all; clients read only their own verified metrics
create policy "admins_all_metrics" on public.campaign_metrics
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_metrics" on public.campaign_metrics
  for select using (public.is_client_owner(client_id));

-- client_approvals: admins manage all; clients read their own & update status/feedback ONLY on their own items
create policy "admins_all_approvals" on public.client_approvals
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_approvals" on public.client_approvals
  for select using (public.is_client_owner(client_id));

create policy "client_update_own_approvals" on public.client_approvals
  for update using (public.is_client_owner(client_id))
  with check (public.is_client_owner(client_id));

-- client_files: admins manage all; clients read metadata ONLY for their own files (downloads via signed URLs)
create policy "admins_all_files" on public.client_files
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_files" on public.client_files
  for select using (public.is_client_owner(client_id));

-- reports: admins manage all; clients read only their own reports
create policy "admins_all_reports" on public.reports
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_reports" on public.reports
  for select using (public.is_client_owner(client_id));

-- notifications: admins manage all; clients read/mark read only their own notifications
create policy "admins_all_notifications" on public.notifications
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_notifications" on public.notifications
  for select using (recipient_type = 'client' and public.is_client_owner(client_id));

create policy "client_update_own_notifications" on public.notifications
  for update using (recipient_type = 'client' and public.is_client_owner(client_id))
  with check (recipient_type = 'client' and public.is_client_owner(client_id));
