/**
 * LUMA STUDIO — submit-lead Supabase Edge Function
 * Handles real public enquiry submissions with validation, honeypot spam protection,
 * IP rate limiting, duplicate detection, unique enquiry ref generation, and admin alerts.
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { cleanText, getClientIp, getCorsHeaders, isValidEmail, jsonResponse, sha256Hex } from '../_shared/security.ts';

const VALID_INDUSTRIES = new Set(['education', 'hospitality', 'cafes', 'healthcare', 'retail', 'architecture', 'other']);
const VALID_PACKAGES = new Set(['starter', 'growth', 'complete', 'custom']);
const VALID_CURRENCIES = new Set(['INR', 'USD']);

function generateEnquiryRef(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
    .slice(0, 5);
  return `LUMA-${y}${m}${d}-${suffix}`;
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
    return jsonResponse(req, 503, { error: 'Lead submission service is not configured on the server.' });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse(req, 400, { error: 'Invalid JSON request payload.' });
  }

  // Honeypot spam trap: bots filling the hidden `website_hp` field are rejected silently
  if (typeof payload.website_hp === 'string' && payload.website_hp.trim().length > 0) {
    return jsonResponse(req, 400, { error: 'Unable to process submission.' });
  }

  const fullName = cleanText(payload.full_name, 120);
  const businessName = cleanText(payload.business_name, 160);
  const email = cleanText(payload.email, 254).toLowerCase();
  const phone = cleanText(payload.phone, 32) || null;
  const industry = cleanText(payload.industry, 40).toLowerCase();
  const requiredService = cleanText(payload.required_service, 120);
  const selectedPackage = cleanText(payload.selected_package || 'growth', 40).toLowerCase();
  const currency = cleanText(payload.budget_currency || 'INR', 8).toUpperCase();
  const projectDetails = cleanText(payload.project_details, 4000);
  const sourcePage = cleanText(payload.source_page || 'contact.html', 120);
  const privacyConsent = payload.privacy_consent === true;

  let estimatedBudget: number | null = null;
  if (payload.estimated_budget !== undefined && payload.estimated_budget !== null && payload.estimated_budget !== '') {
    const parsed = Number(payload.estimated_budget);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 100000000) {
      return jsonResponse(req, 400, { error: 'Please enter a valid estimated budget.' });
    }
    estimatedBudget = Math.round(parsed * 100) / 100;
  }

  // Strict server-side validation
  if (fullName.length < 2) return jsonResponse(req, 400, { error: 'Please provide your full name.' });
  if (businessName.length < 2) return jsonResponse(req, 400, { error: 'Please provide your business or organisation name.' });
  if (!isValidEmail(email)) return jsonResponse(req, 400, { error: 'Please provide a valid email address.' });
  if (!VALID_INDUSTRIES.has(industry)) return jsonResponse(req, 400, { error: 'Please select a valid industry.' });
  if (requiredService.length < 2) return jsonResponse(req, 400, { error: 'Please select a required service.' });
  if (!VALID_PACKAGES.has(selectedPackage)) return jsonResponse(req, 400, { error: 'Please select a valid package option.' });
  if (!VALID_CURRENCIES.has(currency)) return jsonResponse(req, 400, { error: 'Unsupported currency.' });
  if (!privacyConsent) return jsonResponse(req, 400, { error: 'Please confirm privacy consent before submitting.' });

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  // Rate limit per hashed IP (rolling 1-hour window)
  const ipHash = await sha256Hex(`${getClientIp(req)}:${supabaseUrl}`);
  const maxPerHour = Number(Deno.env.get('LEAD_RATE_LIMIT_MAX_PER_HOUR') || '5');
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count: recentIpCount, error: rateErr } = await supabase
    .from('leads')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', oneHourAgo);

  if (!rateErr && typeof recentIpCount === 'number' && recentIpCount >= maxPerHour) {
    return jsonResponse(req, 429, {
      error: 'Too many enquiries submitted recently. Please wait a little while or reach us via WhatsApp.'
    });
  }

  // Duplicate submission guard (same email + business within 15 minutes)
  const fifteenMinsAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { data: existingDup } = await supabase
    .from('leads')
    .select('enquiry_ref, created_at')
    .ilike('email', email)
    .ilike('business_name', businessName)
    .gte('created_at', fifteenMinsAgo)
    .limit(1)
    .maybeSingle();

  if (existingDup) {
    return jsonResponse(req, 200, {
      ok: true,
      duplicate: true,
      enquiry_ref: existingDup.enquiry_ref,
      message: 'We already received your recent enquiry. Our team will respond shortly.'
    });
  }

  const enquiryRef = generateEnquiryRef();

  const { data: inserted, error: insertErr } = await supabase
    .from('leads')
    .insert({
      enquiry_ref: enquiryRef,
      full_name: fullName,
      business_name: businessName,
      email,
      phone,
      industry,
      required_service: requiredService,
      selected_package: selectedPackage,
      estimated_budget: estimatedBudget,
      budget_currency: currency,
      project_details: projectDetails,
      privacy_consent: true,
      source_page: sourcePage,
      ip_hash: ipHash
    })
    .select('id, enquiry_ref, created_at')
    .single();

  if (insertErr || !inserted) {
    console.error('Lead insert failed:', insertErr?.message);
    return jsonResponse(req, 500, { error: 'Could not save your enquiry right now. Please try again.' });
  }

  // Create internal admin notification
  await supabase.from('notifications').insert({
    recipient_type: 'admin',
    title: `New Enquiry: ${businessName} (${enquiryRef})`,
    message: `${fullName} (${email}) enquired about ${requiredService} [${industry}, ${selectedPackage}].`,
    category: 'lead'
  });

  // Optional admin webhook (Slack / Discord / Email relay)
  const webhookUrl = Deno.env.get('ADMIN_NOTIFICATION_WEBHOOK_URL');
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'new_lead',
          enquiry_ref: enquiryRef,
          business_name: businessName,
          full_name: fullName,
          email,
          industry,
          required_service: requiredService,
          selected_package: selectedPackage,
          estimated_budget: estimatedBudget,
          currency
        })
      });
    } catch (whErr) {
      console.warn('Admin webhook warning:', whErr);
    }
  }

  return jsonResponse(req, 201, {
    ok: true,
    duplicate: false,
    enquiry_ref: inserted.enquiry_ref,
    submitted_at: inserted.created_at,
    message: 'Your enquiry has been recorded. A strategist from Luma Studio will respond within one business day.'
  });
});
