/**
 * LUMA STUDIO — client-portal Supabase Edge Function
 * Server-side authorisation for Authentic Client Mode.
 * Supports:
 *   1. Supabase Auth JWT (`Authorization: Bearer <jwt>`)
 *   2. Cryptographically random Client Access Token (`X-Client-Token: <token>`)
 *      verified strictly against SHA-256 hashes in `client_access_tokens`.
 *
 * Actions:
 *   - fetch_workspace: returns ONLY verified records belonging to the authorised client
 *   - submit_approval: persists client approval or change-request feedback + notifies admin
 *   - get_signed_file_url: verifies ownership and returns a 60-second signed private Storage URL
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { cleanText, getCorsHeaders, jsonResponse, sha256Hex } from '../_shared/security.ts';

interface AuthResult {
  clientId: string;
  actorName: string;
  authMethod: 'jwt' | 'access_token';
}

async function authorizeClient(
  req: Request,
  supabaseAdmin: ReturnType<typeof createClient>
): Promise<AuthResult | null> {
  // Method 1: Supabase Auth JWT
  const authHeader = req.headers.get('authorization') || '';
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    const jwt = authHeader.slice(7).trim();
    if (jwt.length > 20) {
      const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(jwt);
      if (!userErr && userData?.user?.id) {
        const { data: clientRow } = await supabaseAdmin
          .from('clients')
          .select('id, contact_name')
          .eq('auth_user_id', userData.user.id)
          .maybeSingle();

        if (clientRow?.id) {
          return {
            clientId: clientRow.id,
            actorName: clientRow.contact_name || userData.user.email || 'Client User',
            authMethod: 'jwt'
          };
        }
      }
    }
  }

  // Method 2: Cryptographically random Access Token verified by SHA-256 hash
  const rawToken = (req.headers.get('x-client-token') || '').trim();
  if (rawToken.length >= 32 && rawToken.length <= 128) {
    const tokenHash = await sha256Hex(rawToken);
    const nowIso = new Date().toISOString();

    const { data: tokenRow } = await supabaseAdmin
      .from('client_access_tokens')
      .select('id, client_id, expires_at, revoked_at')
      .eq('token_hash', tokenHash)
      .is('revoked_at', null)
      .gt('expires_at', nowIso)
      .maybeSingle();

    if (tokenRow?.client_id) {
      await supabaseAdmin
        .from('client_access_tokens')
        .update({ last_used_at: nowIso })
        .eq('id', tokenRow.id);

      const { data: clientRow } = await supabaseAdmin
        .from('clients')
        .select('id, contact_name')
        .eq('id', tokenRow.client_id)
        .maybeSingle();

      if (clientRow?.id) {
        return {
          clientId: clientRow.id,
          actorName: clientRow.contact_name || 'Authorised Client',
          authMethod: 'access_token'
        };
      }
    }
  }

  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: getCorsHeaders(req) });
  }

  if (req.method !== 'POST' && req.method !== 'GET') {
    return jsonResponse(req, 405, { error: 'Method not allowed.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(req, 503, { error: 'Client portal backend is not configured.' });
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const auth = await authorizeClient(req, supabaseAdmin);
  if (!auth) {
    return jsonResponse(req, 401, {
      error: 'Authentication required. Please sign in with your client account or enter a valid access key.'
    });
  }

  let body: Record<string, unknown> = {};
  if (req.method === 'POST') {
    try {
      body = await req.json();
    } catch {
      return jsonResponse(req, 400, { error: 'Invalid JSON request body.' });
    }
  }

  const action = req.method === 'GET' ? 'fetch_workspace' : cleanText(body.action || 'fetch_workspace', 40);

  // 1. FETCH AUTHORISED CLIENT WORKSPACE (Verified data ONLY)
  if (action === 'fetch_workspace') {
    const [
      clientRes,
      projectsRes,
      tasksRes,
      metricsRes,
      approvalsRes,
      approvalHistoryRes,
      filesRes,
      reportsRes,
      notifRes
    ] = await Promise.all([
      supabaseAdmin
        .from('clients')
        .select('id, business_name, contact_name, industry, active_package, monthly_ad_budget, currency, status, created_at')
        .eq('id', auth.clientId)
        .single(),
      supabaseAdmin
        .from('projects')
        .select('id, title, package_tier, status, start_date, target_launch_date, staging_url, production_url, summary, updated_at')
        .eq('client_id', auth.clientId)
        .order('created_at', { ascending: false }),
      supabaseAdmin
        .from('project_tasks')
        .select('id, project_id, title, phase, description, status, sort_order, due_date, completed_at, updated_at')
        .eq('client_id', auth.clientId)
        .order('sort_order', { ascending: true }),
      supabaseAdmin
        .from('campaign_metrics')
        .select('id, project_id, period_start, period_end, channel, currency, actual_ad_spend, actual_leads, actual_conversions, actual_impressions, actual_clicks, data_source, verified_at')
        .eq('client_id', auth.clientId)
        .order('period_end', { ascending: false })
        .limit(24),
      supabaseAdmin
        .from('client_approvals')
        .select('id, project_id, title, deliverable_type, description, preview_url, status, client_feedback, decided_by_name, decided_at, updated_at')
        .eq('client_id', auth.clientId)
        .order('created_at', { ascending: false }),
      supabaseAdmin
        .from('client_approval_history')
        .select('id, approval_id, actor_role, actor_name, decision, comment, created_at')
        .eq('client_id', auth.clientId)
        .order('created_at', { ascending: false })
        .limit(50),
      supabaseAdmin
        .from('client_files')
        .select('id, project_id, file_name, mime_type, file_size_bytes, category, created_at')
        .eq('client_id', auth.clientId)
        .order('created_at', { ascending: false }),
      supabaseAdmin
        .from('reports')
        .select('id, title, reporting_month, executive_summary, file_id, published_at')
        .eq('client_id', auth.clientId)
        .order('reporting_month', { ascending: false }),
      supabaseAdmin
        .from('notifications')
        .select('id, title, message, category, is_read, created_at')
        .eq('recipient_type', 'client')
        .eq('client_id', auth.clientId)
        .order('created_at', { ascending: false })
        .limit(15)
    ]);

    if (clientRes.error || !clientRes.data) {
      return jsonResponse(req, 404, { error: 'Client record could not be loaded.' });
    }

    return jsonResponse(req, 200, {
      ok: true,
      auth_method: auth.authMethod,
      client: clientRes.data,
      projects: projectsRes.data || [],
      tasks: tasksRes.data || [],
      campaign_metrics: metricsRes.data || [],
      approvals: approvalsRes.data || [],
      approval_history: approvalHistoryRes.data || [],
      files: filesRes.data || [],
      reports: reportsRes.data || [],
      notifications: notifRes.data || []
    });
  }

  // 2. SUBMIT CLIENT APPROVAL OR CHANGE REQUEST (Persisted server-side + immutable history)
  if (action === 'submit_approval') {
    const approvalId = cleanText(body.approval_id, 64);
    const decision = cleanText(body.decision, 32);
    const feedback = cleanText(body.feedback || '', 2000);

    if (!approvalId || !['approved', 'changes_requested'].includes(decision)) {
      return jsonResponse(req, 400, { error: 'Valid approval ID and decision are required.' });
    }

    // Strict ownership check prevents IDOR across clients
    const { data: existing } = await supabaseAdmin
      .from('client_approvals')
      .select('id, client_id, title')
      .eq('id', approvalId)
      .eq('client_id', auth.clientId)
      .maybeSingle();

    if (!existing) {
      return jsonResponse(req, 404, { error: 'Approval item not found for your account.' });
    }

    const nowIso = new Date().toISOString();
    const { data: updated, error: updErr } = await supabaseAdmin
      .from('client_approvals')
      .update({
        status: decision,
        client_feedback: feedback,
        decided_by_name: auth.actorName,
        decided_at: nowIso
      })
      .eq('id', approvalId)
      .eq('client_id', auth.clientId)
      .select('id, status, client_feedback, decided_by_name, decided_at')
      .single();

    if (updErr || !updated) {
      return jsonResponse(req, 500, { error: 'Failed to save approval status.' });
    }

    await supabaseAdmin.from('client_approval_history').insert({
      approval_id: approvalId,
      client_id: auth.clientId,
      actor_role: 'client',
      actor_name: auth.actorName,
      decision,
      comment: feedback
    });

    await supabaseAdmin.from('notifications').insert({
      recipient_type: 'admin',
      client_id: auth.clientId,
      title: `Deliverable ${decision === 'approved' ? 'Approved' : 'Changes Requested'}: ${existing.title}`,
      message: feedback ? `${auth.actorName}: ${feedback}` : `${auth.actorName} updated status to ${decision}.`,
      category: 'approval'
    });

    return jsonResponse(req, 200, { ok: true, approval: updated });
  }

  // 3. GENERATE TEMPORARY SIGNED URL FOR PRIVATE FILE VAULT
  if (action === 'get_signed_file_url') {
    const fileId = cleanText(body.file_id, 64);
    if (!fileId) {
      return jsonResponse(req, 400, { error: 'File ID is required.' });
    }

    const { data: fileRow } = await supabaseAdmin
      .from('client_files')
      .select('id, client_id, file_name, storage_path, mime_type')
      .eq('id', fileId)
      .eq('client_id', auth.clientId)
      .maybeSingle();

    if (!fileRow) {
      return jsonResponse(req, 404, { error: 'File not found or access denied.' });
    }

    const { data: signed, error: signErr } = await supabaseAdmin.storage
      .from('client-files')
      .createSignedUrl(fileRow.storage_path, 60, {
        download: body.download === true ? fileRow.file_name : undefined
      });

    if (signErr || !signed?.signedUrl) {
      return jsonResponse(req, 500, { error: 'Could not generate a temporary download link.' });
    }

    return jsonResponse(req, 200, {
      ok: true,
      file_name: fileRow.file_name,
      mime_type: fileRow.mime_type,
      expires_in_seconds: 60,
      signed_url: signed.signedUrl
    });
  }

  return jsonResponse(req, 400, { error: 'Unsupported action.' });
});
