import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FAQSection, { FAQ } from '@/components/ui/FAQSection';
import CostCalculator from './CostCalculator';
import AeoQuickAnswer from '@/components/seo/AeoQuickAnswer';
import { SITE_URL, BRAND_NAME } from '@/config/site';
import styles from '../../services/service-page.module.css';

export const metadata: Metadata = {
  title: 'Website & App Cost Calculator India | BizDevelopment Nagpur',
  description:
    'Estimate custom website, Next.js web app, e-commerce store, mobile app, and software development budgets and timelines in Nagpur with transparent scope assumptions.',
  alternates: {
    canonical: '/tools/website-cost-calculator',
  },
  openGraph: {
    title: 'Website & App Cost Calculator India | BizDevelopment Nagpur',
    description:
      'Estimate custom website, Next.js web app, e-commerce store, mobile app, and software development budgets and timelines in Nagpur with transparent scope assumptions.',
    url: `${SITE_URL}/tools/website-cost-calculator`,
    type: 'website',
    siteName: BRAND_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website & App Cost Calculator India | BizDevelopment Nagpur',
    description:
      'Estimate custom website, Next.js web app, e-commerce store, mobile app, and software development budgets and timelines in Nagpur with transparent scope assumptions.',
  },
};

const calculatorFaqs: FAQ[] = [
  {
    question: 'How accurate is this website and app cost calculator?',
    answer: 'The calculator provides indicative budget brackets in INR based on typical engineering hours required for custom React, Next.js, Express, and database builds in India. Exact pricing is finalized after reviewing your specific content, integrations, and timeline during discovery.',
  },
  {
    question: 'Why does custom Next.js development cost differ from basic template websites?',
    answer: 'Template builders assemble pre-made themes with third-party plugins, whereas custom Next.js and full-stack software involve bespoke TypeScript architecture, semantic HTML, tailored UI/UX components, database modeling, security middleware, and clean SEO setup.',
  },
  {
    question: 'What recurring third-party costs exist outside development?',
    answer: 'Ongoing operational expenses depend on your usage and typically include domain renewal, cloud hosting (Vercel/AWS/Render), managed database tiers, transactional email/SMS APIs (Resend/Twilio), and payment gateway transaction fees.',
  },
  {
    question: 'Can we break a large software or e-commerce project into milestones?',
    answer: 'Yes. Projects are normally structured around clear engineering milestones—starting with architecture and UI prototypes, followed by core MVP implementation, transactional QA, and production launch.',
  },
];

export default function WebsiteCostCalculatorPage() {
  const toolSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${SITE_URL}/tools/website-cost-calculator#tool`,
    name: 'Website, App & Software Cost Calculator',
    url: `${SITE_URL}/tools/website-cost-calculator`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      url: `${SITE_URL}/`,
    },
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }}
      />
      <main className={styles.contentWrapper}>
        <Breadcrumbs
          items={[
            { name: 'Services', url: '/services' },
            { name: 'Project Cost Calculator', url: '/tools/website-cost-calculator' },
          ]}
        />

        <header className={styles.hero}>
          <span className={styles.badge}>Free Planning Utility • Scope &amp; Budget Estimator</span>
          <h1 className={styles.title}>Website &amp; App Development Cost Calculator</h1>
          <p className={styles.lead}>
            Select your project category, application scale, and required technical modules to preview indicative engineering budgets and delivery timelines for custom builds in Nagpur and across India.
          </p>
        </header>

        <CostCalculator />

        <AeoQuickAnswer
          question="What Is the Typical Website, App & Software Cost in Nagpur and India?"
          answer="Indicative starting budgets for custom engineering by BizDevelopment range from ₹20,000–₹50,000 for focused UI/UX design sprints and ₹25,000–₹55,000 for custom corporate websites, up to ₹60,000–₹1,40,000 for custom e-commerce storefronts and ₹90,000–₹2,20,000+ for multi-role software or SaaS systems (excluding GST and third-party API/cloud hosting fees)."
          table={{
            caption: 'Indicative engineering cost and timeline planning reference by project type',
            headers: ['Solution Type', 'Core Stack / Scope', 'Indicative Bracket (INR)', 'Typical Delivery'],
            rows: [
              ['UI/UX Design Sprint', 'Figma wireframes, tokens, interactive clickable prototype', '₹20,000 – ₹50,000', '1–3 weeks'],
              ['Business Website', 'Responsive Next.js/React pages, semantic SEO, contact/WhatsApp routing', '₹25,000 – ₹55,000', '2–4 weeks'],
              ['Next.js Web App / Migration', 'App Router SSR/SSG, 1:1 301 redirect rules, CWV tuning', '₹45,000 – ₹95,000', '3–6 weeks'],
              ['Custom E-Commerce Store', 'Catalog filters, cart, Razorpay/Stripe gateway, admin dashboard', '₹60,000 – ₹1,40,000', '4–8 weeks'],
              ['Mobile App (iOS & Android)', 'React Native / Flutter app with cloud APIs and store submission', '₹85,000 – ₹2,10,000+', '5–10+ weeks'],
              ['Custom Software / SaaS / CRM', 'Role-based accounts, PostgreSQL/Node APIs, workflow automation', '₹90,000 – ₹2,20,000+', '5–10+ weeks'],
            ],
          }}
        />

        <article className={styles.bodyContent}>
          <h2>What Drives Software &amp; Website Cost in Nagpur and India?</h2>
          <p>
            Software pricing varies substantially depending on whether you require a marketing portal, a multi-role B2B wholesale system, an online storefront, or cross-platform iOS and Android apps. Key scope variables include:
          </p>
          <ul>
            <li><strong>Architecture &amp; Stack:</strong> Static/SSR marketing sites require less engineering time than relational PostgreSQL databases, JWT/OAuth auth, and custom REST APIs.</li>
            <li><strong>Interactive Features:</strong> Cart workflows, prescription uploads, dynamic quoting calculators, GST PDF invoicing, and admin inventory dashboards add engineering sprint scope.</li>
            <li><strong>Third-Party Integrations:</strong> Payment gateways (Razorpay, Stripe), email/SMS automation (Resend, Twilio), Cloudinary storage, and ERP webhooks increase API integration testing.</li>
            <li><strong>SEO &amp; Legacy Migration Needs:</strong> Preserving rankings from WordPress/PHP requires URL auditing, canonical alignment, and 1:1 301 redirect rules.</li>
          </ul>

          <p>
            Need deeper service details? Explore{' '}
            <Link href="/services/website-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              Website Development
            </Link>
            ,{' '}
            <Link href="/services/ecommerce-website-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              E-Commerce Development
            </Link>
            ,{' '}
            <Link href="/services/software-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              Custom Software &amp; SaaS
            </Link>
            , or{' '}
            <Link href="/services/mobile-app-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              Mobile App Development
            </Link>.
          </p>
        </article>

        <div style={{ marginTop: '3.5rem' }}>
          <FAQSection
            faqs={calculatorFaqs}
            title={
              <>
                Cost Estimator <span className={styles.accentText}>FAQs</span>
              </>
            }
            subtitle="Questions regarding project scoping, assumptions, and development pricing models."
            id="calculator-faq"
            renderSchema={true}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
