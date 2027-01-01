/**
 * Luma Studio — Shared Navigation, Industry Picker, Currency State & Persistence
 */

import { INDUSTRIES, INDUSTRY_ORDER, CURRENCIES } from './data.js';

const STORAGE_KEY = 'luma_active_industry';
const CURRENCY_KEY = 'luma_active_currency';

const NAV_PAGES = [
  { id: 'home', label: 'Home', href: 'index.html' },
  { id: 'services', label: 'Services', href: 'services.html' },
  { id: 'packages', label: 'Lead Calculator & Plans', href: 'packages.html' },
  { id: 'dashboard', label: 'Client Dashboard', href: 'client-dashboard.html' },
  { id: 'contact', label: 'Get Started', href: 'contact.html' }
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
    showToast(`Personalizing site & lead benchmarks for ${INDUSTRIES[id].name}`);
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
  toast.querySelector('.toast-msg').textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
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
    qp.set('industry', currentIndustryId);
    a.setAttribute('href', `${path}?${qp.toString()}${hash ? '#' + hash : ''}`);
  });
}

function renderHeader(activePageId) {
  const header = document.getElementById('site-header');
  if (!header) return;

  const ind = getIndustry();
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="brand-link" data-internal-nav aria-label="Luma Studio Home">
        <span class="brand-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="#ffffff" stroke-width="2"/>
            <circle cx="12" cy="12" r="3.4" fill="#ffffff"/>
          </svg>
        </span>
        <span class="brand-name">Luma</span>
        <span class="brand-tag">Studio</span>
      </a>

      <nav class="primary-nav" aria-label="Main Menu">
        ${NAV_PAGES.map(
          (p) => `
          <a href="${p.href}" data-internal-nav class="nav-link ${p.id === activePageId ? 'is-active' : ''}" id="nav-${p.id}">
            ${p.label}
          </a>
        `
        ).join('')}
      </nav>

      <div class="header-actions">
        <button type="button" class="sector-pill-btn" id="global-sector-trigger" aria-haspopup="dialog" aria-expanded="false">
          <span class="sector-dot" aria-hidden="true"></span>
          <span data-sector-value>${ind.name}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu" aria-expanded="false">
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
  drawer.innerHTML = `
    ${NAV_PAGES.map(
      (p) => `<a href="${p.href}" data-internal-nav class="nav-link ${p.id === activePageId ? 'is-active' : ''}">${p.label}</a>`
    ).join('')}
    <button type="button" class="btn btn--soft" id="mobile-sector-open" style="margin-top:0.75rem;">
      Change Industry (<span data-sector-value>${ind.name}</span>)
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
          <span class="kicker">Choose Your Industry</span>
          <h2 class="title-md" id="sector-modal-title">What kind of business do you run?</h2>
          <p class="small-muted" style="margin-top:0.35rem;">Lead calculator benchmarks, services, packages, and the Client Dashboard adapt immediately.</p>
        </div>
        <button type="button" class="modal-close" id="sector-modal-close" aria-label="Close">&times;</button>
      </div>

      <div class="sector-modal__grid">
        ${INDUSTRY_ORDER.map((id) => {
          const item = INDUSTRIES[id];
          return `
            <button type="button" class="industry-btn" data-industry-choice="${item.id}" id="modal-sector-${item.id}">
              <span class="industry-btn__name">${item.name}</span>
              <span class="industry-btn__sub">${item.shortSub}</span>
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
}

export function closeSectorModal() {
  const modal = document.getElementById('sector-modal');
  modal?.classList.remove('is-open');
  document.getElementById('global-sector-trigger')?.setAttribute('aria-expanded', 'false');
}

export function renderInlineIndustryPicker(containerId) {
  const host = document.getElementById(containerId);
  if (!host) return;

  host.innerHTML = `
    <div class="industry-picker" role="region" aria-label="Choose your industry">
      <div class="industry-picker__head">
        <span class="industry-picker__label">Pick your industry to personalize services &amp; lead projections</span>
        <span class="small-muted">Your selection stays saved across all 5 pages</span>
      </div>
      <div class="industry-buttons">
        ${INDUSTRY_ORDER.map((id) => {
          const item = INDUSTRIES[id];
          return `
            <button type="button" class="industry-btn" data-industry-choice="${item.id}" id="dock-sector-${item.id}">
              <span class="industry-btn__name">${item.name}</span>
              <span class="industry-btn__sub">${item.shortSub}</span>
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
            <span class="brand-name">Luma</span>
            <span class="brand-tag">Studio</span>
          </div>
          <p class="small-muted" style="max-width:36ch; line-height:1.65;">
            Modern 3D-enhanced websites, transparent lead generation, and a live Client Dashboard so every client tracks their package work and monthly leads in real time.
          </p>
        </div>

        <div>
          <div class="footer-title">Pages</div>
          <ul class="footer-links">
            ${NAV_PAGES.map((p) => `<li><a href="${p.href}" data-internal-nav>${p.label}</a></li>`).join('')}
          </ul>
        </div>

        <div>
          <div class="footer-title">Industries</div>
          <ul class="footer-links">
            ${INDUSTRY_ORDER.map(
              (id) => `<li><button type="button" data-footer-sector="${id}">${INDUSTRIES[id].name}</button></li>`
            ).join('')}
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2027 Luma Studio · hello@lumastudio.co</span>
        <span>Currently viewing: <strong style="color:var(--ink-primary);" data-sector-value>${getIndustry().name}</strong></span>
      </div>
    </div>
  `;

  footer.querySelectorAll('[data-footer-sector]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setIndustry(btn.getAttribute('data-footer-sector'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function setupTransitions() {
  let veil = document.getElementById('page-veil');
  if (!veil) {
    veil = document.createElement('div');
    veil.id = 'page-veil';
    veil.className = 'page-veil';
    document.body.appendChild(veil);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-internal-nav]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;
    const url = new URL(link.href, window.location.href);
    if (url.pathname === window.location.pathname && url.hash) return;
    e.preventDefault();
    veil.classList.add('is-active');
    setTimeout(() => {
      window.location.href = url.toString();
    }, 180);
  });

  window.addEventListener('pageshow', () => veil.classList.remove('is-active'));
}

export function initShell(activePageId) {
  document.documentElement.setAttribute('data-industry', currentIndustryId);
  renderHeader(activePageId);
  renderSectorModal();
  renderFooter();
  syncIndustryUI();
  setupTransitions();
}
