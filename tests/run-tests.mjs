import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { ALL_SERVICES, INDUSTRIES, PACKAGES, CONCEPT_PROJECTS, calculateLeadForecast } from '../js/data.js';
import { escapeHtml, safeUrl, buildWhatsAppUrl, isValidEmail, isValidPhone } from '../js/security.js';
import { trackEvent } from '../js/analytics.js';

const ROOT = process.cwd();
const HTML_FILES = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();

test('All 12 agency capabilities and 6 industries are defined', () => {
  assert.equal(ALL_SERVICES.length, 12);
  assert.equal(Object.keys(INDUSTRIES).length, 6);
  assert.equal(Object.keys(PACKAGES).length, 3);
  assert.ok(CONCEPT_PROJECTS.every((p) => p.badge === 'Internal Concept Project'));
});

test('Lead Projector returns strictly ordered Low < Expected < High scenarios with projection flag', () => {
  for (const indId of Object.keys(INDUSTRIES)) {
    const inr = calculateLeadForecast(indId, 50000, 'INR', 'balanced');
    assert.equal(inr.isProjection, true);
    assert.ok(inr.scenarios.low.leads < inr.scenarios.expected.leads);
    assert.ok(inr.scenarios.expected.leads < inr.scenarios.high.leads);
    assert.ok(inr.adBudgetFormatted.startsWith('₹'));

    const usd = calculateLeadForecast(indId, 1500, 'USD', 'quality');
    assert.ok(usd.adBudgetFormatted.startsWith('$'));
    assert.ok(usd.scenarios.low.leads < usd.scenarios.high.leads);
  }
});

test('Security helpers prevent XSS and unsafe URL protocols', () => {
  const xss = '<script>alert("xss")</script>';
  const escaped = escapeHtml(xss);
  assert.ok(!escaped.includes('<script>'));
  assert.ok(escaped.includes('&lt;script&gt;'));

  assert.equal(safeUrl('javascript:alert(1)'), '#');
  assert.equal(safeUrl('data:text/html,<svg onload=alert(1)>'), '#');
  assert.equal(safeUrl('//evil.example/phish'), '#');
  assert.equal(safeUrl('https://example.com/ok'), 'https://example.com/ok');

  assert.equal(buildWhatsAppUrl('+91 98765 43210', 'Hello'), 'https://wa.me/919876543210?text=Hello');
  assert.equal(buildWhatsAppUrl('123'), null);

  assert.equal(isValidEmail('founder@company.co'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidPhone('+91 98765 43210'), true);
  assert.equal(isValidPhone('bad<script>'), false);
});

test('Analytics allowlist accepts only valid conversion events', () => {
  const expected = [
    'service_view',
    'calculator_used',
    'package_selected',
    'contact_started',
    'generate_lead',
    'whatsapp_click',
    'strategy_call_click'
  ];
  for (const ev of expected) {
    assert.equal(trackEvent(ev, { test: true }), true);
  }
  assert.equal(trackEvent('unknown_event'), false);
});

test('SEO, heading hierarchy, noindex on private routes, and zero broken internal HTML links', () => {
  const titles = new Set();
  const descs = new Set();

  for (const file of HTML_FILES) {
    const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    assert.equal(h1Count, 1, `${file} must contain exactly one <h1>`);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch, `${file} missing <title>`);
    assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> in ${file}`);
    titles.add(titleMatch[1]);

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
    assert.ok(descMatch, `${file} missing meta description`);
    assert.ok(!descs.has(descMatch[1]), `Duplicate meta description in ${file}`);
    descs.add(descMatch[1]);

    if (file === 'client-dashboard.html' || file === 'admin.html') {
      assert.match(html, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i, `${file} must have noindex, nofollow`);
    } else {
      assert.match(html, /<link\s+rel="canonical"/i, `${file} should have canonical link`);
    }

    // Verify all relative *.html links point to existing files
    const hrefMatches = [...html.matchAll(/href="([a-z0-9\-]+\.html)(?:[?#][^"]*)?"/gi)];
    for (const m of hrefMatches) {
      const target = m[1];
      assert.ok(fs.existsSync(path.join(ROOT, target)), `Broken internal link ${target} in ${file}`);
    }
  }
});

test('No exposed secrets, fake file toasts, or localStorage approval hacks in frontend code', () => {
  const frontendFiles = [
    ...HTML_FILES,
    ...fs.readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js')).map((f) => path.join('js', f))
  ];
  for (const rel of frontendFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.ok(!content.includes('service_role'), `Potential service_role leak in ${rel}`);
    assert.ok(!/eyJ[A-Za-z0-9_\-]{30,}\./.test(content), `Hardcoded JWT found in ${rel}`);
  }

  const dashHtml = fs.readFileSync(path.join(ROOT, 'client-dashboard.html'), 'utf8');
  assert.ok(dashHtml.includes('DEMO ENVIRONMENT — All displayed data is illustrative.'));
  assert.ok(dashHtml.includes('Data unavailable'));
  assert.ok(!dashHtml.includes('luma_client_approvals'));
});

test('Supabase SQL migrations define all 11 tables, RLS, and private Storage bucket', () => {
  const sql1 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/001_initial_schema.sql'), 'utf8');
  const tables = [
    'agency_admins', 'leads', 'clients', 'client_access_tokens',
    'projects', 'project_tasks', 'campaign_metrics', 'client_approvals',
    'client_files', 'reports', 'notifications'
  ];
  for (const t of tables) {
    assert.match(sql1, new RegExp(`create table if not exists public\\.${t}\\b`, 'i'), `Missing table ${t}`);
    assert.match(sql1, new RegExp(`alter table public\\.${t} enable row level security`, 'i'), `Missing RLS on ${t}`);
  }

  const sql2 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/002_storage_policies.sql'), 'utf8');
  assert.match(sql2, /'client-files'/);
  assert.match(sql2, /public\s*=\s*false/i);
});

test('Migration 003 approval history, admin file deletion, sitemap coverage & responsive KPI grids', () => {
  const sql3 = fs.readFileSync(path.join(ROOT, 'supabase/migrations/003_approval_history_and_views.sql'), 'utf8');
  assert.match(sql3, /create table if not exists public\.client_approval_history/i);
  assert.match(sql3, /alter table public\.client_approval_history enable row level security/i);
  assert.match(sql3, /security_invoker\s*=\s*true/i);

  const adminFn = fs.readFileSync(path.join(ROOT, 'supabase/functions/admin-actions/index.ts'), 'utf8');
  assert.ok(adminFn.includes("action === 'delete_client_file'"));
  assert.ok(adminFn.includes("action === 'mint_client_token'"));

  const dashHtml = fs.readFileSync(path.join(ROOT, 'client-dashboard.html'), 'utf8');
  assert.ok(!dashHtml.includes('grid-template-columns:repeat(4'), 'Inline 4-column grid breaks mobile viewports');
  assert.ok(dashHtml.includes('verified-approval-history'));

  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const page of ['project-meridian.html', 'project-solis.html', 'project-sunbeam.html', 'project-milo.html']) {
    assert.ok(fs.existsSync(path.join(ROOT, page)), `Missing ${page}`);
    assert.ok(sitemap.includes(page), `${page} missing from sitemap.xml`);
  }
  assert.ok(!sitemap.includes('client-dashboard.html'), 'Private client-dashboard must NOT be in sitemap.xml');
  assert.ok(!sitemap.includes('admin.html'), 'Private admin must NOT be in sitemap.xml');
});
