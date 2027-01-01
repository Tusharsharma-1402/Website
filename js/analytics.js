/**
 * LUMA STUDIO — Privacy-Conscious Conversion Analytics
 * Supports events:
 *   - service_view
 *   - calculator_used
 *   - package_selected
 *   - contact_started
 *   - generate_lead (ONLY fired after verified backend persistence)
 *   - whatsapp_click
 *   - strategy_call_click
 */

import { CONFIG } from './config.js';

const ALLOWED_EVENTS = new Set([
  'service_view',
  'calculator_used',
  'package_selected',
  'contact_started',
  'generate_lead',
  'whatsapp_click',
  'strategy_call_click'
]);

const sessionEvents = [];

function isDoNotTrackEnabled() {
  const navDnt = typeof navigator !== 'undefined' && navigator.doNotTrack === '1';
  const winDnt = typeof window !== 'undefined' && window.doNotTrack === '1';
  return navDnt || winDnt;
}

export function trackEvent(eventName, properties = {}) {
  if (!ALLOWED_EVENTS.has(eventName)) return false;

  const entry = {
    event: eventName,
    page: typeof window !== 'undefined' ? window.location.pathname.split('/').pop() || 'index.html' : '',
    timestamp: new Date().toISOString(),
    properties: { ...properties }
  };

  sessionEvents.push(entry);

  if (typeof window !== 'undefined') {
    window.__LUMA_ANALYTICS_LOG__ = sessionEvents;
  }

  if (isDoNotTrackEnabled()) return true;

  // Forward to Google Tag Manager / GA4 dataLayer if installed on host
  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...properties });
  }

  // Optional custom privacy-friendly analytics endpoint
  if (CONFIG.analyticsEndpoint && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      const blob = new Blob([JSON.stringify(entry)], { type: 'application/json' });
      navigator.sendBeacon(CONFIG.analyticsEndpoint, blob);
    } catch (_) {}
  }

  return true;
}

export function getSessionAnalyticsEvents() {
  return [...sessionEvents];
}
