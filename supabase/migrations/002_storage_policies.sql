-- ==============================================================================
-- LUMA STUDIO — Private Storage Bucket & Security Policies (Migration 002)
-- Bucket `client-files` is STRICTLY PRIVATE (`public = false`).
-- Files are stored at `<client_id>/<project_id>/<uuid>-<filename>` and served
-- exclusively through short-lived server-generated signed URLs.
-- ==============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'client-files',
  'client-files',
  false,
  26214400, -- 25 MB max per file
  array[
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/svg+xml',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'text/csv',
    'application/zip'
  ]
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Admins can upload, list, download, and delete inside private bucket
create policy "admins_manage_client_files_storage"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'client-files'
  and public.is_agency_admin()
)
with check (
  bucket_id = 'client-files'
  and public.is_agency_admin()
);

-- Authenticated clients may read objects strictly inside their own `<client_id>/...` prefix
create policy "clients_read_own_folder_storage"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'client-files'
  and exists (
    select 1
    from public.clients c
    where c.auth_user_id = auth.uid()
      and (storage.foldername(name))[1] = c.id::text
  )
);
