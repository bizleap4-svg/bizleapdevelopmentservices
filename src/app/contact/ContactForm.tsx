'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { submitContactForm, ContactFormState } from './actions';
import styles from './ContactForm.module.css';

const VALID_SERVICES = new Set([
  'website-development',
  'software-development',
  'nextjs-engineering',
  'ecommerce-development',
  'mobile-app-development',
  'ui-ux-design',
  'website-redesign',
  'other',
]);

function ContactFormFields({
  initialService,
  initialScope,
}: {
  initialService: string;
  initialScope: string;
}) {
  const [selectedService, setSelectedService] = useState(
    VALID_SERVICES.has(initialService) ? initialService : 'website-development'
  );
  const [messageText, setMessageText] = useState(initialScope);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState<ContactFormState | null>(null);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setClientErrors({});
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get('name') as string)?.trim() || '';
    const email = (formData.get('email') as string)?.trim() || '';
    const phone = (formData.get('phone') as string)?.trim() || '';
    const service = (formData.get('service') as string)?.trim() || selectedService;
    const message = (formData.get('message') as string)?.trim() || '';

    const errors: Record<string, string> = {};
    if (!name || name.length < 2) {
      errors.name = 'Please provide your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (phone && phone.replace(/\D/g, '').length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!message || message.length < 10) {
      errors.message = 'Please provide brief project details (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      trackEvent('contact_form_error', {
        error_type: 'client_validation',
        error_fields: Object.keys(errors).join(','),
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitContactForm({ success: false, message: '' }, formData);
      setFormState(result);

      if (result.success) {
        trackEvent('generate_lead', {
          service_category: service,
          has_phone: Boolean(phone),
          prefilled_from_tool: Boolean(initialScope),
        });
      } else {
        trackEvent('contact_form_error', {
          error_type: 'server_validation',
          service_category: service,
        });
      }
    } catch {
      trackEvent('contact_form_error', {
        error_type: 'network_failure',
        service_category: service,
      });
      setFormState({
        success: false,
        message: 'A network error occurred while submitting. Please try again or email us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState(null);
    setClientErrors({});
    setMessageText('');
  };

  if (formState?.success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`${styles.alert} ${styles.alertSuccess}`}
        style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '2rem', gap: '1rem', borderRadius: '12px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CheckCircle2 size={24} color="#059669" aria-hidden="true" />
          <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#065f46', fontWeight: 700 }}>
            Inquiry Received Successfully!
          </h3>
        </div>
        <p style={{ margin: 0, color: '#065f46', fontSize: '1rem', lineHeight: 1.6 }}>
          {formState.message}
        </p>
        <p style={{ margin: 0, color: '#047857', fontSize: '0.925rem' }}>
          Our software engineering team in Nagpur will review your requirements and reach out within 24 hours.
        </p>
        <button
          type="button"
          onClick={handleReset}
          style={{
            marginTop: '0.5rem',
            padding: '0.65rem 1.25rem',
            backgroundColor: '#065f46',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  const errors = clientErrors || formState?.errors || {};

  return (
    <div>
      {formState && !formState.success && (
        <div role="alert" aria-live="polite" className={`${styles.alert} ${styles.alertError}`} style={{ marginBottom: '1.5rem' }}>
          <AlertCircle size={20} aria-hidden="true" />
          <span>{formState.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div>
          <label htmlFor="contact-name" className={styles.label}>
            Your Name <span className={styles.required}>*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="e.g. Rahul Sharma"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
          />
          {errors.name && <p className={styles.errorMessage}>{errors.name}</p>}
        </div>

        <div className={styles.rowGrid}>
          <div>
            <label htmlFor="contact-email" className={styles.label}>
              Work Email <span className={styles.required}>*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="rahul@company.com"
              className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            />
            {errors.email && <p className={styles.errorMessage}>{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="contact-phone" className={styles.label}>
              Phone Number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
            />
            {errors.phone && <p className={styles.errorMessage}>{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="contact-service" className={styles.label}>
            Service Needed
          </label>
          <select
            id="contact-service"
            name="service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className={styles.select}
          >
            <option value="website-development">Website Development (Nagpur)</option>
            <option value="software-development">Custom Software, SaaS &amp; API Development</option>
            <option value="nextjs-engineering">Next.js &amp; React Web Application</option>
            <option value="ecommerce-development">E-Commerce Website Development</option>
            <option value="mobile-app-development">Mobile App Development (iOS &amp; Android)</option>
            <option value="ui-ux-design">UI/UX Interface &amp; Product Design</option>
            <option value="website-redesign">Legacy Platform Migration / Redesign</option>
            <option value="other">Other Software Engineering Consultation</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className={styles.label}>
            Project Scope &amp; Requirements <span className={styles.required}>*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Briefly describe your objectives, functional features, timeline, and current platform challenges..."
            className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
          />
          {errors.message && <p className={styles.errorMessage}>{errors.message}</p>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start', marginTop: '0.5rem' }}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.submitBtn}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Submitting...
              </>
            ) : (
              <>
                Send Project Inquiry <Send size={16} aria-hidden="true" />
              </>
            )}
          </button>

          <p style={{ margin: 0, fontSize: '0.9rem', color: '#595959' }}>
            Prefer direct messaging? Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Project%20Inquiry%20via%20Website`}
              onClick={() => trackEvent('email_click', { location: 'contact_form' })}
              style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}
            >
              {CONTACT_EMAIL}
            </a>{' '}
            or chat on{' '}
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi BizDevelopment team, I would like to discuss a software or website project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'contact_form' })}
              style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}
            >
              WhatsApp ↗
            </a>.
          </p>
        </div>
      </form>
    </div>
  );
}

function ContactFormInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service') || '';
  const scopeParam = searchParams.get('scope') || '';

  return (
    <ContactFormFields
      key={`${serviceParam}:${scopeParam}`}
      initialService={serviceParam}
      initialScope={scopeParam}
    />
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div style={{ padding: '1rem 0', color: '#595959' }}>Loading project inquiry form...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
