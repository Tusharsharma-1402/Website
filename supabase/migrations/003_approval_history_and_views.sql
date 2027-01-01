-- ==============================================================================
-- LUMA STUDIO — Immutable Approval History & RLS Compatibility Views (Migration 003)
-- ==============================================================================

create table if not exists public.client_approval_history (
  id uuid primary key default gen_random_uuid(),
  approval_id uuid not null references public.client_approvals(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  actor_role text not null check (actor_role in ('client', 'admin')),
  actor_name text not null check (char_length(actor_name) between 1 and 140),
  decision text not null check (decision in ('submitted', 'approved', 'changes_requested', 'revised')),
  comment text not null default '' check (char_length(comment) <= 2000),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_approval_history_approval on public.client_approval_history (approval_id, created_at desc);
create index if not exists idx_approval_history_client on public.client_approval_history (client_id, created_at desc);

alter table public.client_approval_history enable row level security;

create policy "admins_all_approval_history" on public.client_approval_history
  for all using (public.is_agency_admin()) with check (public.is_agency_admin());

create policy "client_read_own_approval_history" on public.client_approval_history
  for select using (public.is_client_owner(client_id));

create policy "client_insert_own_approval_history" on public.client_approval_history
  for insert with check (actor_role = 'client' and public.is_client_owner(client_id));

-- Security-invoker compatibility views (strictly respect caller's RLS policies)
create or replace view public.approvals
with (security_invoker = true) as
  select * from public.client_approvals;

create or replace view public.admin_users
with (security_invoker = true) as
  select * from public.agency_admins;
