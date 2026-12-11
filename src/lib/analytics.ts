// Privacy-safe event & AI referral tracking utilities (zero PII transmitted)

export type AnalyticsEventName =
  | 'generate_lead'
  | 'contact_form_error'
  | 'cta_click'
  | 'phone_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'calculator_complete'
  | 'portfolio_filter'
  | 'ai_referral_landing';

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

export const AI_REFERRAL_STORAGE_KEY = 'bd_ai_ref';

const PII_BLOCKED_KEYS = new Set(['name', 'email', 'phone', 'message', 'address', 'fullName']);

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrEvent: string | Date,
      params?: AnalyticsParams
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function getStoredAiAttribution(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = window.sessionStorage.getItem(AI_REFERRAL_STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { source?: string };
    return typeof parsed?.source === 'string' && parsed.source ? parsed.source : undefined;
  } catch {
    return undefined;
  }
}

export function trackEvent(eventName: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;

  const cleanParams: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && !PII_BLOCKED_KEYS.has(key)) {
      cleanParams[key] = value;
    }
  }

  if (eventName !== 'ai_referral_landing' && !cleanParams.attributed_ai_source) {
    const aiSource = getStoredAiAttribution();
    if (aiSource) {
      cleanParams.attributed_ai_source = aiSource;
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, cleanParams);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...cleanParams,
    });
  }
}
