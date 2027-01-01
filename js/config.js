/**
 * LUMA STUDIO — Public Runtime Configuration
 *
 * SECURITY NOTICE:
 * Only PUBLIC, browser-safe configuration belongs here.
 * NEVER place SUPABASE_SERVICE_ROLE_KEY, private API secrets, or admin passwords in frontend files.
 *
 * To connect your live Supabase project, set `supabaseUrl` and `supabaseAnonKey` below
 * (or inject `window.LUMA_CONFIG` via a separate git-ignored runtime config script).
 */

const DEFAULTS = {
  brandName: 'LUMA STUDIO',
  siteUrl: 'https://tusharsharma-1402.github.io/Website',
  contactEmail: 'hello@lumastudio.co',

  // Supabase public connection (leave empty until your Supabase project is provisioned)
  supabaseUrl: '',
  supabaseAnonKey: '',

  // Conversion channels (international digits only for WhatsApp, e.g. "919876543210")
  whatsappNumber: '',
  whatsappDefaultMessage: 'Hi Luma Studio, I would like to discuss a digital growth project.',
  strategyCallUrl: '',

  // Optional privacy-friendly analytics webhook endpoint
  analyticsEndpoint: ''
};

const runtimeOverride = (typeof window !== 'undefined' && window.LUMA_CONFIG && typeof window.LUMA_CONFIG === 'object')
  ? window.LUMA_CONFIG
  : {};

export const CONFIG = Object.freeze({
  ...DEFAULTS,
  ...runtimeOverride
});

export function isSupabaseConfigured() {
  const url = String(CONFIG.supabaseUrl || '').trim();
  const key = String(CONFIG.supabaseAnonKey || '').trim();
  return (
    url.startsWith('https://') &&
    url.includes('.supabase.co') &&
    !url.includes('YOUR-PROJECT-REF') &&
    key.length > 20 &&
    !key.includes('YOUR_SUPABASE')
  );
}

export function isWhatsAppConfigured() {
  const digits = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && !/^9+$/.test(digits);
}

export function isStrategyCallConfigured() {
  const url = String(CONFIG.strategyCallUrl || '').trim();
  return url.startsWith('https://') && !url.includes('your-luma-studio');
}
