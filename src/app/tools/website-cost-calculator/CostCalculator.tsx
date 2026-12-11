'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Info } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { WHATSAPP_URL } from '@/config/site';

type ProjectCategory =
  | 'website-development'
  | 'nextjs-engineering'
  | 'ecommerce-development'
  | 'software-development'
  | 'mobile-app-development'
  | 'ui-ux-design';

interface CategoryConfig {
  label: string;
  baseMin: number;
  baseMax: number;
  baseWeeksMin: number;
  baseWeeksMax: number;
  description: string;
}

const CATEGORIES: Record<ProjectCategory, CategoryConfig> = {
  'website-development': {
    label: 'Custom Business Website / Corporate Portal',
    baseMin: 25000,
    baseMax: 55000,
    baseWeeksMin: 2,
    baseWeeksMax: 4,
    description: 'Responsive Next.js or React site with semantic SEO, lead forms, and CMS/static architecture.',
  },
  'nextjs-engineering': {
    label: 'Next.js Web App / Legacy Migration',
    baseMin: 45000,
    baseMax: 95000,
    baseWeeksMin: 3,
    baseWeeksMax: 6,
    description: 'App Router architecture, SSR/ISR, redirect mapping, and Core Web Vitals optimization.',
  },
  'ecommerce-development': {
    label: 'Custom E-Commerce Storefront',
    baseMin: 60000,
    baseMax: 140000,
    baseWeeksMin: 4,
    baseWeeksMax: 8,
    description: 'Product catalog, cart drawer, payment gateway (Razorpay/Stripe), and order/admin dashboard.',
  },
  'software-development': {
    label: 'Custom Software / SaaS / B2B Portal',
    baseMin: 90000,
    baseMax: 220000,
    baseWeeksMin: 5,
    baseWeeksMax: 10,
    description: 'Role-based accounts, Express/PostgreSQL API backend, workflow dashboards, and automation.',
  },
  'mobile-app-development': {
    label: 'Cross-Platform Mobile App (iOS & Android)',
    baseMin: 85000,
    baseMax: 210000,
    baseWeeksMin: 5,
    baseWeeksMax: 10,
    description: 'React Native or Flutter app with cloud APIs, push notifications, and store publishing setup.',
  },
  'ui-ux-design': {
    label: 'UI/UX Design & Figma Prototype Sprint',
    baseMin: 20000,
    baseMax: 50000,
    baseWeeksMin: 1,
    baseWeeksMax: 3,
    description: 'User flows, desktop & mobile wireframes, design tokens, and interactive Figma prototype.',
  },
};

const SCOPE_OPTIONS = [
  { id: 'design', label: 'Bespoke Figma UI/UX System', minAdd: 12000, maxAdd: 25000, weeksAdd: 1 },
  { id: 'auth', label: 'User Auth & Role-Based Dashboards', minAdd: 18000, maxAdd: 35000, weeksAdd: 1 },
  { id: 'payments', label: 'Payment Gateway (Razorpay / Stripe) & Invoices', minAdd: 15000, maxAdd: 30000, weeksAdd: 1 },
  { id: 'cms', label: 'Custom Admin Panel & Inventory CRUD', minAdd: 22000, maxAdd: 45000, weeksAdd: 1 },
  { id: 'automation', label: 'WhatsApp / SMS / Email Notifications & Webhooks', minAdd: 10000, maxAdd: 20000, weeksAdd: 0 },
  { id: 'seoMigration', label: 'Technical SEO & 301 Legacy URL Migration', minAdd: 12000, maxAdd: 22000, weeksAdd: 1 },
];

const SCALE_MULTIPLIERS = [
  { id: 'focused', label: 'Focused Scope (up to 8 screens / core flows)', multiplier: 1.0 },
  { id: 'growth', label: 'Standard Business (8–20 screens / catalog & modules)', multiplier: 1.25 },
  { id: 'enterprise', label: 'Multi-Module System (20+ views / B2B + Admin)', multiplier: 1.55 },
];

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount / 1000) * 1000);
}

export default function CostCalculator() {
  const [category, setCategory] = useState<ProjectCategory>('website-development');
  const [scaleId, setScaleId] = useState<string>('focused');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [hasInteracted, setHasInteracted] = useState(false);

  const toggleAddon = (id: string) => {
    setHasInteracted(true);
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const base = CATEGORIES[category];
    const scale = SCALE_MULTIPLIERS.find((s) => s.id === scaleId) || SCALE_MULTIPLIERS[0];
    const addonsMin = selectedAddons.reduce(
      (sum, id) => sum + (SCOPE_OPTIONS.find((a) => a.id === id)?.minAdd || 0),
      0
    );
    const addonsMax = selectedAddons.reduce(
      (sum, id) => sum + (SCOPE_OPTIONS.find((a) => a.id === id)?.maxAdd || 0),
      0
    );
    const addonsWeeks = selectedAddons.reduce(
      (sum, id) => sum + (SCOPE_OPTIONS.find((a) => a.id === id)?.weeksAdd || 0),
      0
    );

    const totalMin = (base.baseMin + addonsMin) * scale.multiplier;
    const totalMax = (base.baseMax + addonsMax) * scale.multiplier;
    const weeksMin = base.baseWeeksMin + Math.floor(addonsWeeks / 2);
    const weeksMax = base.baseWeeksMax + addonsWeeks + (scale.id === 'enterprise' ? 2 : 0);

    return {
      totalMin,
      totalMax,
      weeksMin,
      weeksMax,
      scaleLabel: scale.label,
      categoryLabel: base.label,
    };
  }, [category, scaleId, selectedAddons]);

  const addonNames = selectedAddons
    .map((id) => SCOPE_OPTIONS.find((a) => a.id === id)?.label)
    .filter(Boolean);

  const scopeSummaryText = [
    `Estimated Project Type: ${estimate.categoryLabel}`,
    `Scope Scale: ${estimate.scaleLabel}`,
    `Included Modules: ${addonNames.length > 0 ? addonNames.join(', ') : 'Core foundational deliverables'}`,
    `Indicative Range Shown: ${formatInr(estimate.totalMin)} - ${formatInr(estimate.totalMax)} (~${estimate.weeksMin}-${estimate.weeksMax} weeks)`,
    'Please share a technical breakdown and timeline for our requirements:',
  ].join('\n');

  const contactHref = `/contact?service=${encodeURIComponent(category)}&scope=${encodeURIComponent(scopeSummaryText)}`;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        margin: '2rem 0 3rem',
        alignItems: 'start',
      }}
    >
      {/* Controls */}
      <div
        style={{
          padding: '2rem',
          background: '#fafafa',
          borderRadius: '16px',
          border: '1px solid #eaeaea',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
        }}
      >
        <div>
          <label
            htmlFor="calc-category"
            style={{ display: 'block', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem', color: '#111' }}
          >
            1. Primary Solution Type
          </label>
          <select
            id="calc-category"
            value={category}
            onChange={(e) => {
              const nextCat = e.target.value as ProjectCategory;
              setCategory(nextCat);
              setHasInteracted(true);
              trackEvent('calculator_complete', { project_type: nextCat, scale: scaleId });
            }}
            style={{
              width: '100%',
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              border: '1px solid #d4d4d8',
              background: '#ffffff',
              color: '#111111',
              fontSize: '0.95rem',
              fontWeight: 500,
            }}
          >
            {Object.entries(CATEGORIES).map(([key, cfg]) => (
              <option key={key} value={key}>
                {cfg.label}
              </option>
            ))}
          </select>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: '#595959' }}>
            {CATEGORIES[category].description}
          </p>
        </div>

        <div>
          <span style={{ display: 'block', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem', color: '#111' }}>
            2. Application Size &amp; Page Complexity
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {SCALE_MULTIPLIERS.map((s) => (
              <label
                key={s.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  border: scaleId === s.id ? '2px solid #111111' : '1px solid #e4e4e7',
                  background: '#ffffff',
                  cursor: 'pointer',
                  fontSize: '0.92rem',
                  color: '#111111',
                }}
              >
                <input
                  type="radio"
                  name="calc-scale"
                  value={s.id}
                  checked={scaleId === s.id}
                  onChange={() => {
                    setScaleId(s.id);
                    setHasInteracted(true);
                    trackEvent('calculator_complete', { project_type: category, scale: s.id });
                  }}
                />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <span style={{ display: 'block', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem', color: '#111' }}>
            3. Optional Engineering Modules &amp; Integrations
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {SCOPE_OPTIONS.map((opt) => {
              const checked = selectedAddons.includes(opt.id);
              return (
                <label
                  key={opt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '10px',
                    border: checked ? '1.5px solid #111111' : '1px solid #e4e4e7',
                    background: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    color: '#111111',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      toggleAddon(opt.id);
                      trackEvent('calculator_complete', {
                        project_type: category,
                        scale: scaleId,
                        addon_toggled: opt.id,
                      });
                    }}
                  />
                  <span>{opt.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Estimate Summary Panel */}
      <div
        style={{
          padding: '2rem',
          background: '#111111',
          color: '#ffffff',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#E5B82E', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          <Calculator size={18} aria-hidden="true" />
          Indicative Planning Estimate
        </div>

        <div>
          <p style={{ margin: '0 0 0.35rem', fontSize: '0.9rem', color: '#d4d4d8' }}>
            Estimated Investment Range (INR)
          </p>
          <div style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
            {formatInr(estimate.totalMin)} – {formatInr(estimate.totalMax)}
          </div>
          <p style={{ margin: '0.65rem 0 0', fontSize: '0.95rem', color: '#E5B82E', fontWeight: 600 }}>
            Estimated Delivery Window: {estimate.weeksMin} to {estimate.weeksMax} weeks
          </p>
        </div>

        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.06)', borderRadius: '10px', fontSize: '0.85rem', color: '#e4e4e7', lineHeight: 1.6 }}>
          <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#ffffff', marginBottom: '0.4rem' }}>
            <Info size={15} aria-hidden="true" /> Assumptions &amp; Limitations
          </strong>
          <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
            <li>Figures represent planning brackets for custom architecture—not a binding final quote.</li>
            <li>Excludes GST, third-party SaaS/API subscriptions (SMS, Cloudinary, cloud tiers), and domain registration.</li>
            <li>Final milestone pricing is confirmed after a written technical discovery review.</li>
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link
            href={contactHref}
            onClick={() =>
              trackEvent('cta_click', {
                location: 'cost_calculator',
                label: 'request_proposal',
                project_type: category,
                interacted: hasInteracted,
              })
            }
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.95rem 1.4rem',
              background: '#E5B82E',
              color: '#111111',
              borderRadius: '10px',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: '0.95rem',
            }}
          >
            Request Proposal with These Specs <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={`${WHATSAPP_URL}?text=${encodeURIComponent(scopeSummaryText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'cost_calculator', project_type: category })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.85rem 1.4rem',
              background: 'transparent',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: '10px',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '0.9rem',
            }}
          >
            Discuss Estimate on WhatsApp ↗
          </a>
        </div>
      </div>
    </div>
  );
}
