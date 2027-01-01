/**
 * LUMA STUDIO — Shared Shell, Accessible Navigation, Configurable WhatsApp/Call CTAs & Persistence
 * Security: Uses safe escaping & explicit URL sanitisation; never reads auth state from URL params.
 */

import { INDUSTRIES, INDUSTRY_ORDER, CURRENCIES } from './data.js';
import { CONFIG, isWhatsAppConfigured, isStrategyCallConfigured } from './config.js';
import { buildWhatsAppUrl, escapeHtml, safeUrl } from './security.js';
import { trackEvent } from './analytics.js';

const STORAGE_KEY = 'luma_active_industry';
const CURRENCY_KEY = 'luma_active_currency';

const NAV_PAGES = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'services', label: 'Services', href: 'services.html' },
  { id: 'portfolio', label: 'Work', href: 'portfolio.html' },
  { id: 'packages', label: 'Plans & Calculator', href: 'packages.html' },
  { id: 'dashboard', label: 'Client Portal', href: 'client-dashboard.html' },
  { id: 'contact', label: 'Start a Project', href: 'contact.html' }
];

let currentIndustryId = resolveInitialIndustry();
let currentCurrency = resolveInitialCurrency();
const industryListeners = new Set();
const currencyListeners = new Set();
let toastTimer = null;

function resolveInitialIndustry() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('industry');
  if (fromUrl && INDUSTRIES[fromUrl]) {
    try { localStorage.setItem(STORAGE_KEY, fromUrl); } catch (_) {}
    return fromUrl;
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && INDUSTRIES[stored]) return stored;
  } catch (_) {}
  return 'education';
}

function resolveInitialCurrency() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('currency');
  if (fromUrl && CURRENCIES[fromUrl]) {
    try { localStorage.setItem(CURRENCY_KEY, fromUrl); } catch (_) {}
    return fromUrl;
  }
  try {
    const stored = localStorage.getItem(CURRENCY_KEY);
    if (stored && CURRENCIES[stored]) return stored;
  } catch (_) {}
  return 'INR';
}

export function getIndustry() {
  return INDUSTRIES[currentIndustryId];
}

export function getCurrency() {
  return currentCurrency;
}

export function setCurrency(code) {
  if (!CURRENCIES[code] || code === currentCurrency) return;
  currentCurrency = code;
  try { localStorage.setItem(CURRENCY_KEY, code); } catch (_) {}
  currencyListeners.forEach((fn) => fn(code));
}

export function onCurrencyChange(fn) {
  currencyListeners.add(fn);
  return () => currencyListeners.delete(fn);
}

export function setIndustry(id, { silent = false } = {}) {
  if (!INDUSTRIES[id]) return;
  const changed = currentIndustryId !== id;
  currentIndustryId = id;
  document.documentElement.setAttribute('data-industry', id);

  try { localStorage.setItem(STORAGE_KEY, id); } catch (_) {}

  try {
    const url = new URL(window.location.href);
    url.searchParams.set('industry', id);
    window.history.replaceState({}, '', url.toString());
  } catch (_) {}

  syncIndustryUI();
  industryListeners.forEach((fn) => fn(INDUSTRIES[id], id));

  if (changed && !silent) {
    showToast(`View tailored for ${INDUSTRIES[id].name}`);
  }
}

export function onIndustryChange(fn) {
  industryListeners.add(fn);
  return () => industryListeners.delete(fn);
}

export function showToast(message) {
  let toast = document.getElementById('luma-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'luma-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `<span class="sector-dot" aria-hidden="true"></span><span class="toast-msg"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-msg').textContent = String(message || '');
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

export function getWhatsAppHref(customMessage = '') {
  if (!isWhatsAppConfigured()) return null;
  const ind = getIndustry();
  const msg = customMessage || `${CONFIG.whatsappDefaultMessage} (Industry: ${ind.name})`;
  return buildWhatsAppUrl(CONFIG.whatsappNumber, msg);
}

export function getStrategyCallHref() {
  if (isStrategyCallConfigured()) return safeUrl(CONFIG.strategyCallUrl);
  return `contact.html?industry=${currentIndustryId}&service=Digital+Marketing+Strategy`;
}

function syncIndustryUI() {
  const ind = getIndustry();
  document.querySelectorAll('[data-sector-value]').forEach((el) => {
    el.textContent = ind.name;
  });

  document.querySelectorAll('[data-industry-choice]').forEach((btn) => {
    const active = btn.getAttribute('data-industry-choice') === currentIndustryId;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('a[data-internal-nav]').forEach((a) => {
    const rawHref = a.getAttribute('data-base-href') || a.getAttribute('href');
    a.setAttribute('data-base-href', rawHref);
    const [pathAndQuery, hash] = rawHref.split('#');
    const [path, existingQuery] = pathAndQuery.split('?');
    const qp = new URLSearchParams(existingQuery || '');
    // Never propagate industry params onto private admin/privacy routes unnecessarily
    if (path !== 'privacy.html' && path !== 'admin.html') {
      qp.set('industry', currentIndustryId);
    }
    const qs = qp.toString();
    a.setAttribute('href', `${path}${qs ? '?' + qs : ''}${hash ? '#' + hash : ''}`);
  });
}

function ensureSkipLink() {
  if (document.querySelector('.skip-link')) return;
  const main = document.querySelector('main');
  if (main && !main.id) main.id = 'main-content';
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = '#main-content';
  skip.textContent = 'Skip to main content';
  document.body.prepend(skip);
}

function renderHeader(activePageId) {
  const header = document.getElementById('site-header');
  if (!header) return;

  const ind = getIndustry();
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="brand-link" data-internal-nav aria-label="LUMA STUDIO Home">
        <span class="brand-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="#ffffff" stroke-width="2"/>
            <circle cx="12" cy="12" r="3.4" fill="#ffffff"/>
          </svg>
        </span>
        <span class="brand-name">LUMA</span>
        <span class="brand-tag">STUDIO</span>
      </a>

      <nav class="primary-nav" aria-label="Primary Navigation">
        ${NAV_PAGES.map(
          (p) => `
          <a href="${p.href}" data-internal-nav class="nav-link ${p.id === activePageId ? 'is-active' : ''}" id="nav-${p.id}" ${p.id === activePageId ? 'aria-current="page"' : ''}>
            ${escapeHtml(p.label)}
          </a>
        `
        ).join('')}
      </nav>

      <div class="header-actions">
        <button type="button" class="sector-pill-btn" id="global-sector-trigger" aria-haspopup="dialog" aria-expanded="false" aria-label="Select industry">
          <span class="sector-dot" aria-hidden="true"></span>
          <span data-sector-value>${escapeHtml(ind.name)}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2.5 5.5H15.5M2.5 12.5H15.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  const drawer = document.createElement('div');
  drawer.className = 'mobile-drawer';
  drawer.id = 'mobile-drawer';
  drawer.setAttribute('aria-label', 'Mobile Navigation');
  drawer.innerHTML = `
    ${NAV_PAGES.map(
      (p) => `<a href="${p.href}" data-internal-nav class="nav-link ${p.id === activePageId ? 'is-active' : ''}">${escapeHtml(p.label)}</a>`
    ).join('')}
    <button type="button" class="btn btn--soft" id="mobile-sector-open" style="margin-top:0.75rem;">
      Change Industry (<span data-sector-value>${escapeHtml(ind.name)}</span>)
    </button>
  `;
  document.body.appendChild(drawer);

  const mobileBtn = document.getElementById('mobile-menu-btn');
  mobileBtn?.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.getElementById('mobile-sector-open')?.addEventListener('click', () => {
    drawer.classList.remove('is-open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
    openSectorModal();
  });

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 14);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function renderSectorModal() {
  const modal = document.createElement('div');
  modal.className = 'sector-modal';
  modal.id = 'sector-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'sector-modal-title');

  modal.innerHTML = `
    <div class="sector-modal__box">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem;">
        <div>
          <span class="kicker">Industry Context</span>
          <h2 class="title-md" id="sector-modal-title">Select your operating industry</h2>
          <p class="small-muted" style="margin-top:0.35rem;">Services, concept examples, and lead projection assumptions adapt immediately.</p>
        </div>
        <button type="button" class="modal-close" id="sector-modal-close" aria-label="Close industry selector">&times;</button>
      </div>

      <div class="sector-modal__grid">
        ${INDUSTRY_ORDER.map((id) => {
          const item = INDUSTRIES[id];
          return `
            <button type="button" class="industry-btn" data-industry-choice="${item.id}" id="modal-sector-${item.id}">
              <span class="industry-btn__name">${escapeHtml(item.name)}</span>
              <span class="industry-btn__sub">${escapeHtml(item.shortSub)}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('sector-modal-close')?.addEventListener('click', closeSectorModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSectorModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeSectorModal();
  });

  modal.querySelectorAll('[data-industry-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setIndustry(btn.getAttribute('data-industry-choice'));
      closeSectorModal();
    });
  });

  document.getElementById('global-sector-trigger')?.addEventListener('click', openSectorModal);
}

export function openSectorModal() {
  const modal = document.getElementById('sector-modal');
  modal?.classList.add('is-open');
  document.getElementById('global-sector-trigger')?.setAttribute('aria-expanded', 'true');
  document.getElementById('sector-modal-close')?.focus();
}

export function closeSectorModal() {
  const modal = document.getElementById('sector-modal');
  modal?.classList.remove('is-open');
  const trigger = document.getElementById('global-sector-trigger');
  trigger?.setAttribute('aria-expanded', 'false');
  trigger?.focus();
}

export function renderInlineIndustryPicker(containerId) {
  const host = document.getElementById(containerId);
  if (!host) return;

  host.innerHTML = `
    <div class="industry-picker" role="region" aria-label="Industry selector">
      <div class="industry-picker__head">
        <span class="industry-picker__label">Select your industry to tailor services &amp; lead projections</span>
        <span class="small-muted">Persists across public pages</span>
      </div>
      <div class="industry-buttons">
        ${INDUSTRY_ORDER.map((id) => {
          const item = INDUSTRIES[id];
          return `
            <button type="button" class="industry-btn" data-industry-choice="${item.id}" id="dock-sector-${item.id}">
              <span class="industry-btn__name">${escapeHtml(item.name)}</span>
              <span class="industry-btn__sub">${escapeHtml(item.shortSub)}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  host.querySelectorAll('[data-industry-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setIndustry(btn.getAttribute('data-industry-choice'));
    });
  });

  syncIndustryUI();
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const waHref = getWhatsAppHref();
  const callHref = getStrategyCallHref();
  const callExternal = isStrategyCallConfigured();

  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand-link" style="margin-bottom:0.75rem;">
            <span class="brand-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="#ffffff" stroke-width="2"/>
                <circle cx="12" cy="12" r="3.4" fill="#ffffff"/>
              </svg>
            </span>
            <span class="brand-name">LUMA</span>
            <span class="brand-tag">STUDIO</span>
          </div>
          <p class="small-muted" style="max-width:36ch; line-height:1.65;">
            Digital growth &amp; technology agency building conversion-focused websites, automation systems, performance marketing, and secure client portals.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-top:1.1rem;">
            <a href="${escapeHtml(callHref)}" ${callExternal ? 'target="_blank" rel="noopener noreferrer"' : 'data-internal-nav'} class="btn btn--soft" data-track-call style="padding:0.55rem 1.05rem; font-size:0.82rem;">
              Book a Strategy Call
            </a>
            ${
              waHref
                ? `<a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary" data-track-wa style="padding:0.55rem 1.05rem; font-size:0.82rem;">WhatsApp Us</a>`
                : `<a href="contact.html" data-internal-nav class="btn btn--secondary" style="padding:0.55rem 1.05rem; font-size:0.82rem;">Request Quotation</a>`
            }
          </div>
        </div>

        <div>
          <div class="footer-title">Platform</div>
          <ul class="footer-links">
            ${NAV_PAGES.map((p) => `<li><a href="${p.href}" data-internal-nav>${escapeHtml(p.label)}</a></li>`).join('')}
            <li><a href="admin.html">Agency Admin Console</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-title">Industries</div>
          <ul class="footer-links">
            ${INDUSTRY_ORDER.map(
              (id) => `<li><button type="button" data-footer-sector="${id}">${escapeHtml(INDUSTRIES[id].name)}</button></li>`
            ).join('')}
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2027 LUMA STUDIO · <a href="mailto:${escapeHtml(CONFIG.contactEmail)}">${escapeHtml(CONFIG.contactEmail)}</a> · <a href="privacy.html">Privacy Policy</a></span>
        <span>Active industry context: <strong style="color:var(--ink-primary);" data-sector-value>${escapeHtml(getIndustry().name)}</strong></span>
      </div>
    </div>
  `;

  footer.querySelectorAll('[data-footer-sector]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setIndustry(btn.getAttribute('data-footer-sector'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Render floating WhatsApp pill ONLY when a valid WhatsApp number is configured
  if (waHref && !document.getElementById('luma-whatsapp-fab')) {
    const fab = document.createElement('a');
    fab.id = 'luma-whatsapp-fab';
    fab.className = 'wa-fab';
    fab.href = waHref;
    fab.target = '_blank';
    fab.rel = 'noopener noreferrer';
    fab.setAttribute('aria-label', 'Chat with Luma Studio on WhatsApp');
    fab.textContent = 'WhatsApp';
    fab.addEventListener('click', () => trackEvent('whatsapp_click', { location: 'floating_fab', industry: currentIndustryId }));
    document.body.appendChild(fab);
  }
}

function bindGlobalConversionTracking() {
  document.addEventListener('click', (e) => {
    const waEl = e.target.closest('[data-track-wa]');
    if (waEl) {
      trackEvent('whatsapp_click', { location: 'page_cta', industry: currentIndustryId });
    }
    const callEl = e.target.closest('[data-track-call]');
    if (callEl) {
      trackEvent('strategy_call_click', { location: 'page_cta', industry: currentIndustryId });
    }
  });
}

function setupScrollReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('main .section:not(.hero)');
  if (!targets.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      sec.classList.add('reveal-ready');
      obs.observe(sec);
    }
  });
}

export function initShell(activePageId) {
  document.documentElement.setAttribute('data-industry', currentIndustryId);
  ensureSkipLink();
  renderHeader(activePageId);
  renderSectorModal();
  renderFooter();
  syncIndustryUI();
  bindGlobalConversionTracking();
  setupScrollReveal();
}
