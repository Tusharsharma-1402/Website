/**
 * LUMA STUDIO — Frontend Security, Sanitisation & Safe DOM Utilities
 * Prevents XSS when rendering dynamic or user-supplied values.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;'
};

/**
 * Escapes HTML special characters so untrusted strings cannot execute markup/scripts.
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Validates that a URL uses an explicit safe protocol (https:, http:, mailto:, or relative path).
 * Blocks javascript:, data:, vbscript:, and protocol-relative injection.
 */
export function safeUrl(url) {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('//')) return '#';
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (/^[a-zA-Z0-9._\-/#?=&%]+$/.test(trimmed)) return trimmed;
  return '#';
}

/**
 * Formats a compliant WhatsApp click-to-chat URL (`https://wa.me/<digits>?text=...`).
 * Returns null if the number is missing or invalid.
 */
export function buildWhatsAppUrl(phoneNumber, message = '') {
  const digits = String(phoneNumber || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  const encoded = encodeURIComponent(String(message || '').slice(0, 500));
  return encoded ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/${digits}`;
}

export function isValidEmail(email) {
  return typeof email === 'string' && /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(email.trim()) && email.trim().length <= 254;
}

export function isValidPhone(phone) {
  if (!phone || !String(phone).trim()) return true; // optional unless required
  const cleaned = String(phone).trim();
  return /^[+\d\s\-()]{7,24}$/.test(cleaned);
}

/**
 * Safe DOM element builder using textContent by default instead of innerHTML.
 */
export function createEl(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined || val === null || val === false) continue;
    if (key === 'className') node.className = String(val);
    else if (key === 'text') node.textContent = String(val);
    else if (key === 'href') node.setAttribute('href', safeUrl(String(val)));
    else if (key === 'dataset' && typeof val === 'object') {
      for (const [dk, dv] of Object.entries(val)) node.dataset[dk] = String(dv);
    } else if (key.startsWith('on') && typeof val === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else {
      node.setAttribute(key, val === true ? '' : String(val));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    node.appendChild(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
  }
  return node;
}

export function formatBytes(bytes) {
  const num = Number(bytes);
  if (!Number.isFinite(num) || num <= 0) return '—';
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDateShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
