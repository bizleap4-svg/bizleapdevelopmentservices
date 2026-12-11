// Privacy-safe event tracking utilities (zero PII transmitted)

export type AnalyticsEventName =
  | 'generate_lead'
  | 'contact_form_error'
  | 'cta_click'
  | 'phone_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'calculator_complete'
  | 'portfolio_filter';

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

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

export function trackEvent(eventName: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (typeof window === 'undefined') return;

  const cleanParams: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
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
