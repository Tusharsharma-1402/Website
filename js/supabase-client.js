/**
 * LUMA STUDIO — Zero-Dependency Supabase REST, Auth & Edge Functions Client
 * Designed for static GitHub Pages hosting with strict security:
 *   - Uses ONLY public `supabaseUrl` + `supabaseAnonKey` from js/config.js
 *   - Stores active auth sessions in `sessionStorage` (cleared when tab closes)
 *   - Never fabricates backend success if Supabase is not configured
 */

import { CONFIG, isSupabaseConfigured } from './config.js';

const SESSION_KEY = 'luma_sb_session';
const CLIENT_TOKEN_KEY = 'luma_client_access_token';

function getBaseUrl() {
  return String(CONFIG.supabaseUrl || '').replace(/\/+$/, '');
}

function getAnonKey() {
  return String(CONFIG.supabaseAnonKey || '').trim();
}

export function getAuthSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.expires_at && Date.now() > parsed.expires_at * 1000) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

export function saveAuthSession(session) {
  try {
    if (!session) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (_) {}
}

export function getStoredClientToken() {
  try {
    return sessionStorage.getItem(CLIENT_TOKEN_KEY) || '';
  } catch (_) {
    return '';
  }
}

export function saveClientToken(token) {
  try {
    if (!token) sessionStorage.removeItem(CLIENT_TOKEN_KEY);
    else sessionStorage.setItem(CLIENT_TOKEN_KEY, token.trim());
  } catch (_) {}
}

export function clearAllAuth() {
  saveAuthSession(null);
  saveClientToken('');
}

/**
 * Checks URL hash after Supabase Magic Link redirect (`#access_token=...`)
 * and immediately strips tokens from the address bar so they never leak in history.
 */
export function consumeAuthHashIfPresent() {
  if (typeof window === 'undefined' || !window.location.hash) return null;
  const hashParams = new URLSearchParams(window.location.hash.slice(1));
  const accessToken = hashParams.get('access_token');
  if (!accessToken) return null;

  const expiresIn = Number(hashParams.get('expires_in')) || 3600;
  const session = {
    access_token: accessToken,
    refresh_token: hashParams.get('refresh_token') || '',
    expires_at: Math.floor(Date.now() / 1000) + expiresIn
  };
  saveAuthSession(session);
  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
  return session;
}

async function parseJsonSafe(res) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: text || 'Unexpected server response.' };
  }
}

export async function signInWithPassword(email, password) {
  if (!isSupabaseConfigured()) {
    throw new Error('Backend authentication is not yet configured. See docs/SETUP_AND_DEPLOYMENT.md.');
  }
  const res = await fetch(`${getBaseUrl()}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      'apikey': getAnonKey(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email: email.trim(), password })
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.msg || data.error || 'Invalid email or password.');
  }
  const session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || '',
    expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
    user: data.user || null
  };
  saveAuthSession(session);
  return session;
}

export async function requestMagicLink(email, redirectPath = 'client-dashboard.html') {
  if (!isSupabaseConfigured()) {
    throw new Error('Backend authentication is not yet configured.');
  }
  const redirectTo = `${String(CONFIG.siteUrl).replace(/\/+$/, '')}/${redirectPath}`;
  const res = await fetch(`${getBaseUrl()}/auth/v1/otp`, {
    method: 'POST',
    headers: {
      'apikey': getAnonKey(),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: email.trim(),
      create_user: false,
      options: { emailRedirectTo: redirectTo }
    })
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.msg || data.error || 'Could not send sign-in link.');
  }
  return { ok: true };
}

export async function signOut() {
  const session = getAuthSession();
  clearAllAuth();
  if (isSupabaseConfigured() && session?.access_token) {
    try {
      await fetch(`${getBaseUrl()}/auth/v1/logout`, {
        method: 'POST',
        headers: {
          'apikey': getAnonKey(),
          'Authorization': `Bearer ${session.access_token}`
        }
      });
    } catch (_) {}
  }
}

export async function invokeEdgeFunction(name, payload = {}, { clientToken = '' } = {}) {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      unconfigured: true,
      status: 503,
      error: 'Live backend is awaiting Supabase configuration (js/config.js).'
    };
  }

  const headers = {
    'apikey': getAnonKey(),
    'Content-Type': 'application/json'
  };

  const session = getAuthSession();
  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }
  const token = clientToken || getStoredClientToken();
  if (token) {
    headers['X-Client-Token'] = token;
  }

  const res = await fetch(`${getBaseUrl()}/functions/v1/${name}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      error: data.error || data.message || `Request failed (${res.status}).`,
      data
    };
  }
  return { ok: true, status: res.status, data };
}

/**
 * Authenticated PostgREST helper for Admin Console operations (enforced by PostgreSQL RLS).
 */
export async function restRequest(tablePath, { method = 'GET', body = null, query = '' } = {}) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase backend is not configured.');
  }
  const session = getAuthSession();
  if (!session?.access_token) {
    throw new Error('Administrator sign-in is required.');
  }
  const res = await fetch(`${getBaseUrl()}/rest/v1/${tablePath}${query ? '?' + query : ''}`, {
    method,
    headers: {
      'apikey': getAnonKey(),
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
      'Prefer': method === 'POST' || method === 'PATCH' ? 'return=representation' : ''
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.message || data.error || `Database request failed (${res.status}).`);
  }
  return data;
}

/**
 * Uploads a validated file binary to a server-issued Supabase Storage signed upload URL.
 */
export async function uploadFileToSignedUrl(signedUrl, file) {
  const res = await fetch(signedUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': file.type || 'application/octet-stream'
    },
    body: file
  });
  if (!res.ok) {
    throw new Error(`Storage upload failed (${res.status}).`);
  }
  return true;
}

// Convenience wrappers
export const submitLeadToBackend = (payload) => invokeEdgeFunction('submit-lead', payload);
export const fetchClientWorkspace = (clientToken = '') =>
  invokeEdgeFunction('client-portal', { action: 'fetch_workspace' }, { clientToken });
export const submitClientApproval = (approvalId, decision, feedback = '') =>
  invokeEdgeFunction('client-portal', {
    action: 'submit_approval',
    approval_id: approvalId,
    decision,
    feedback
  });
export const requestSignedFileUrl = (fileId, download = false) =>
  invokeEdgeFunction('client-portal', {
    action: 'get_signed_file_url',
    file_id: fileId,
    download
  });
