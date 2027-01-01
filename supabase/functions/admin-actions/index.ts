/**
 * LUMA STUDIO — admin-actions Supabase Edge Function
 * Strictly verified against Supabase Auth JWT + active `agency_admins` table row.
 * Handles:
 *   - mint_client_token: creates a 32-byte cryptographically random token, stores ONLY SHA-256 hash
 *   - revoke_client_token: revokes an active client portal token
 *   - create_signed_upload: validates file type/size and creates a scoped upload path in private Storage
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { cleanText, getCorsHeaders, jsonResponse, sanitizeFilename, sha256Hex } from '../_shared/security.ts';

const ALLOWED_MIME_TYPES = new Set([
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
]);
const MAX_BYTES = 25 * 1024 * 1024; // 25 MB

function generateSecureToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) });
  }

  if (req.method !== 'POST') {
    return jsonResponse(req, 405, { error: 'Method not allowed.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(req, 503, { error: 'Admin service is not configured.' });
  }

  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) {
    return jsonResponse(req, 401, { error: 'Administrator authentication required.' });
  }
  const jwt = authHeader.slice(7).trim();

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(jwt);
  if (userErr || !userData?.user?.id) {
    return jsonResponse(req, 401, { error: 'Invalid or expired administrator session.' });
  }

  const { data: adminRow } = await supabaseAdmin
    .from('agency_admins')
    .select('id, role, is_active')
    .eq('user_id', userData.user.id)
    .eq('is_active', true)
    .maybeSingle();

  if (!adminRow) {
    return jsonResponse(req, 403, { error: 'Administrator privileges are required.' });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return jsonResponse(req, 400, { error: 'Invalid JSON payload.' });
  }

  const action = cleanText(body.action, 40);

  if (action === 'mint_client_token') {
    const clientId = cleanText(body.client_id, 64);
    const label = cleanText(body.label || 'Client Portal Access Key', 120);
    const validDays = Math.max(1, Math.min(365, Number(body.valid_days) || 90));

    if (!clientId) return jsonResponse(req, 400, { error: 'client_id is required.' });

    const { data: clientExists } = await supabaseAdmin
      .from('clients')
      .select('id, business_name')
      .eq('id', clientId)
      .maybeSingle();

    if (!clientExists) return jsonResponse(req, 404, { error: 'Client not found.' });

    const rawToken = generateSecureToken();
    const tokenHash = await sha256Hex(rawToken);
    const expiresAt = new Date(Date.now() + validDays * 24 * 60 * 60 * 1000).toISOString();

    const { data: created, error: insErr } = await supabaseAdmin
      .from('client_access_tokens')
      .insert({
        client_id: clientId,
        token_hash: tokenHash,
        label,
        expires_at: expiresAt,
        created_by: userData.user.id
      })
      .select('id, label, expires_at')
      .single();

    if (insErr || !created) {
      return jsonResponse(req, 500, { error: 'Failed to create access token.' });
    }

    // Return raw token ONCE so admin can send it securely; only the hash is stored in PostgreSQL
    return jsonResponse(req, 201, {
      ok: true,
      token_id: created.id,
      raw_token: rawToken,
      expires_at: created.expires_at,
      warning: 'Save this access key now. Only its cryptographic hash is stored on the server.'
    });
  }

  if (action === 'revoke_client_token') {
    const tokenId = cleanText(body.token_id, 64);
    if (!tokenId) return jsonResponse(req, 400, { error: 'token_id is required.' });

    const { error } = await supabaseAdmin
      .from('client_access_tokens')
      .update({ revoked_at: new Date().toISOString() })
      .eq('id', tokenId);

    if (error) return jsonResponse(req, 500, { error: 'Could not revoke token.' });
    return jsonResponse(req, 200, { ok: true });
  }

  if (action === 'create_signed_upload') {
    const clientId = cleanText(body.client_id, 64);
    const projectId = cleanText(body.project_id, 64);
    const fileName = sanitizeFilename(cleanText(body.file_name, 200));
    const mimeType = cleanText(body.mime_type, 120);
    const fileSize = Number(body.file_size_bytes);

    if (!clientId || !projectId) return jsonResponse(req, 400, { error: 'client_id and project_id are required.' });
    if (!ALLOWED_MIME_TYPES.has(mimeType)) return jsonResponse(req, 400, { error: 'File type is not permitted.' });
    if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_BYTES) {
      return jsonResponse(req, 400, { error: 'File size must be between 1 byte and 25 MB.' });
    }

    const storagePath = `${clientId}/${projectId}/${crypto.randomUUID()}-${fileName}`;
    const { data, error } = await supabaseAdmin.storage
      .from('client-files')
      .createSignedUploadUrl(storagePath);

    if (error || !data) {
      return jsonResponse(req, 500, { error: 'Could not prepare private upload URL.' });
    }

    return jsonResponse(req, 200, {
      ok: true,
      storage_path: storagePath,
      signed_url: data.signedUrl,
      token: data.token
    });
  }

  if (action === 'delete_client_file') {
    const fileId = cleanText(body.file_id, 64);
    if (!fileId) return jsonResponse(req, 400, { error: 'file_id is required.' });

    const { data: fileRow } = await supabaseAdmin
      .from('client_files')
      .select('id, storage_path, file_name')
      .eq('id', fileId)
      .maybeSingle();

    if (!fileRow) return jsonResponse(req, 404, { error: 'File record not found.' });

    const { error: rmStorageErr } = await supabaseAdmin.storage
      .from('client-files')
      .remove([fileRow.storage_path]);

    if (rmStorageErr) {
      return jsonResponse(req, 500, { error: 'Failed to delete object from private storage.' });
    }

    const { error: rmDbErr } = await supabaseAdmin
      .from('client_files')
      .delete()
      .eq('id', fileId);

    if (rmDbErr) {
      return jsonResponse(req, 500, { error: 'Removed storage object but failed to clean metadata row.' });
    }

    return jsonResponse(req, 200, { ok: true, deleted_file: fileRow.file_name });
  }

  return jsonResponse(req, 400, { error: 'Unsupported admin action.' });
});
