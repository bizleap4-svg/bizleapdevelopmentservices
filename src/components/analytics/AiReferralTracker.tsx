'use client';

import { useEffect } from 'react';
import { AI_REFERRAL_STORAGE_KEY, trackEvent } from '@/lib/analytics';

const AI_REFERRER_MAP: ReadonlyArray<{ match: string; source: string }> = [
  { match: 'chatgpt.com', source: 'chatgpt' },
  { match: 'chat.openai.com', source: 'chatgpt' },
  { match: 'perplexity.ai', source: 'perplexity' },
  { match: 'claude.ai', source: 'claude' },
  { match: 'gemini.google.com', source: 'gemini' },
  { match: 'copilot.microsoft.com', source: 'copilot' },
  { match: 'you.com', source: 'you_ai' },
  { match: 'phind.com', source: 'phind' },
];

function detectAiSource(): { source: string; method: string } | null {
  try {
    if (typeof document !== 'undefined' && document.referrer) {
      const refUrl = new URL(document.referrer);
      const host = refUrl.hostname.toLowerCase();
      for (const entry of AI_REFERRER_MAP) {
        if (host === entry.match || host.endsWith(`.${entry.match}`)) {
          return { source: entry.source, method: 'referrer' };
        }
      }
      if (host.endsWith('bing.com') && refUrl.pathname.toLowerCase().includes('chat')) {
        return { source: 'copilot_bing', method: 'referrer' };
      }
    }

    if (typeof window !== 'undefined' && window.location.search) {
      const utmSource = (new URLSearchParams(window.location.search).get('utm_source') || '').toLowerCase();
      for (const entry of AI_REFERRER_MAP) {
        if (utmSource.includes(entry.match) || utmSource === entry.source) {
          return { source: entry.source, method: 'utm_source' };
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}

export default function AiReferralTracker() {
  useEffect(() => {
    try {
      const alreadyTracked = window.sessionStorage.getItem(AI_REFERRAL_STORAGE_KEY);
      if (alreadyTracked) return;

      const detected = detectAiSource();
      if (!detected) return;

      const landingPath = window.location.pathname || '/';
      window.sessionStorage.setItem(
        AI_REFERRAL_STORAGE_KEY,
        JSON.stringify({ source: detected.source, landingPath })
      );

      trackEvent('ai_referral_landing', {
        ai_source: detected.source,
        detection_method: detected.method,
        landing_path: landingPath,
      });
    } catch {
      // Fail silently if sessionStorage is restricted in strict privacy contexts
    }
  }, []);

  return null;
}
