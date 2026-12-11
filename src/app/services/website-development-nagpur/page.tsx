import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import FAQSection, { FAQ } from '@/components/ui/FAQSection';
import ProjectsWeBuilt from '@/components/services/ProjectsWeBuilt';
import AeoQuickAnswer from '@/components/seo/AeoQuickAnswer';
import { SITE_URL, SITE_NAME, BRAND_NAME, SOCIAL_LINKS } from '@/config/site';
import styles from '../service-page.module.css';

export const metadata: Metadata = {
  title: 'Website Development Company in Nagpur | Bizleap Development',
  description:
    'Custom website development company in Nagpur. We engineer fast Next.js corporate portals, web applications, and responsive websites built for business growth.',
  alternates: {
    canonical: '/services/website-development-nagpur',
  },
  openGraph: {
    title: 'Website Development Company in Nagpur | Bizleap Development',
    description:
      'Custom website development company in Nagpur. We engineer fast Next.js corporate portals, web applications, and responsive websites built for business growth.',
    url: `${SITE_URL}/services/website-development-nagpur`,
    type: 'website',
    siteName: BRAND_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Development Company in Nagpur | Bizleap Development',
    description:
      'Custom website development company in Nagpur. We engineer fast Next.js corporate portals, web applications, and responsive websites built for business growth.',
  },
};

const websiteFaqs: FAQ[] = [
  {
    question: 'How do custom Next.js websites outperform template builders like WordPress?',
    answer: 'Unlike generic WordPress themes that load dozens of conflicting plugins, unoptimized stylesheets, and heavy database queries, custom Next.js websites are compiled into lightweight static HTML and pre-rendered JavaScript. This results in sub-second page loads, near-zero server overhead, immunity to common CMS database vulnerabilities, and superior Core Web Vitals scores that directly improve search rankings and mobile conversion rates.',
  },
  {
    question: 'What types of businesses in Nagpur do you build custom websites for?',
    answer: 'We build tailored digital platforms for a wide range of enterprises across Nagpur and Maharashtra, including industrial manufacturers, healthcare clinics and diagnostic networks, professional training institutes, financial advisory firms, educational academies, and high-growth commercial enterprises. Every build is architected around the client’s unique workflow, user journey, and brand identity.',
  },
  {
    question: 'What is your standard development lifecycle and timeline for a corporate website?',
    answer: 'A standard custom website development project typically spans 2 to 4 weeks from project kickoff to production release. Our delivery process consists of five distinct phases: technical discovery, interactive Figma UI prototyping, component-driven frontend and backend engineering, cross-browser QA with performance audits, and edge cloud deployment with SSL and DNS mapping.',
  },
  {
    question: 'How do you preserve existing search rankings when rebuilding an established website?',
    answer: 'Before writing any code, our engineers perform a complete crawl of your existing domain to map every legacy URL, canonical tag, and meta structure. We then implement automated 1:1 server-side 301 redirect tables, match heading hierarchies, and enhance schema markup so that all accumulated organic authority transfers seamlessly to the modern Next.js platform without traffic disruption.',
  },
  {
    question: 'Do you provide ongoing maintenance and feature enhancement after launch?',
    answer: 'Yes. Every website we build includes post-launch warranty support covering uptime monitoring, dependency updates, and bug fixes. We also offer ongoing engineering retainers for enterprises that require continuous feature additions, conversion rate experiments, database tuning, and API integrations.',
  },
  {
    question: 'How can our company get started with a website project in Nagpur?',
    answer: 'You can initiate an engagement by submitting your project specifications through our online contact form or calling our Nagpur office directly. Our software engineering leads will review your requirements, conduct an initial architectural consultation, and deliver a detailed scope document with concrete deliverables and delivery timelines.',
  },
  {
    question: 'How should businesses select a website development company in Nagpur?',
    answer: 'Verify three practical signals before hiring: inspect deployed live sites in your browser for readable server-rendered HTML and fast mobile performance, confirm full post-launch ownership of your domain, DNS, and source code repository, and insist on transparent milestone-scoped deliverables rather than vague package guarantees.',
  },
];

export default function WebsiteDevelopmentNagpurPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/website-development-nagpur#service`,
    name: 'Website Development Company in Nagpur',
    url: `${SITE_URL}/services/website-development-nagpur`,
    serviceType: 'Website Development',
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    areaServed: [
      { '@type': 'City', name: 'Nagpur' },
      { '@type': 'City', name: 'Wardha' },
      { '@type': 'City', name: 'Amravati' },
      { '@type': 'City', name: 'Chandrapur' },
      { '@type': 'City', name: 'Akola' },
      { '@type': 'AdministrativeArea', name: 'Vidarbha' },
      { '@type': 'State', name: 'Maharashtra' },
      { '@type': 'Country', name: 'India' },
    ],
    description:
      'Full-stack website development, custom corporate web portals, and performant Next.js engineering in Nagpur, Maharashtra.',
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <main className={styles.contentWrapper}>
        <Breadcrumbs
          items={[
            { name: 'Services', url: '/services' },
            { name: 'Website Development Nagpur', url: '/services/website-development-nagpur' },
          ]}
        />

        <header className={styles.hero}>
          <span className={styles.badge}>Custom Web Engineering • Nagpur, Maharashtra</span>
          <h1 className={styles.title}>Website Development Company in Nagpur</h1>
          <p className={styles.lead}>
            Bizleap Development engineers high-performance, bespoke corporate websites and scalable web applications for businesses in Nagpur and across India. We replace slow, generic templates with tailor-made Next.js and React architectures engineered to turn casual traffic into qualified commercial leads.
          </p>
          <div className={styles.ctaRow}>
            <Link href="/contact?service=website-development" className={styles.primaryCta}>
              Discuss Your Website Project
            </Link>
            <Link href="/work" className={styles.secondaryCta}>
              View Live Client Builds
            </Link>
          </div>
        </header>

        <article className={styles.bodyContent}>
          <AeoQuickAnswer
            question="How Does Custom Website Development Differ From Template Builders in Nagpur?"
            answer="Custom website development with Next.js and React renders semantic server-side HTML without plugin bloat, keeping asset ownership cleanly under your domain and code repository. Standard corporate projects by BizDevelopment typically deliver in 2 to 4 weeks starting from an indicative ₹25,000–₹55,000 planning bracket depending on integrations."
            table={{
              caption: 'Comparison of Custom Next.js Website Engineering vs Template CMS Builders',
              headers: ['Evaluation Criteria', 'Custom Next.js / React Engineering', 'Generic Template CMS Builders'],
              rows: [
                ['Initial HTML & Crawlability', 'Server-rendered / static HTML with complete metadata & JSON-LD', 'Often weighed down by nested theme wrappers and client scripts'],
                ['Security & Maintenance', 'Minimal surface area; typed components without third-party plugin chains', 'Requires frequent theme and third-party plugin security patches'],
                ['Feature Flexibility', 'Tailored forms, calculators, API hooks, and clean URL routing', 'Constrained by pre-built templates and plugin compatibility'],
                ['Source Code Ownership', '100% client-owned codebase, domain, and deployment control', 'Often tied to proprietary page-builder formats or SaaS tiers'],
              ],
            }}
          />

          <h2>Why Custom Engineering Matters for Modern Businesses</h2>
          <p>
            Your corporate website is the digital headquarters of your company. When potential clients, institutional partners, or enterprise buyers evaluate your organization, the performance, visual authority, and responsiveness of your web portal directly shape their perception of your credibility. Traditional agencies often rely on bloated CMS themes and pre-built site builders that suffer from sluggish response times, fragile third-party plugins, and poor mobile responsiveness.
          </p>
          <p>
            At Bizleap Development, headquartered on Wardha Road in Nagpur, we approach web development as an engineering discipline. Every website we build is authored using clean, maintainable TypeScript, modular components, and server-side rendering. This architectural rigor ensures sub-second initial server responses, near-instantaneous page transitions, and effortless scalability as your monthly visitor volume grows.
          </p>

          <h2>Who Our Website Development Services Are Built For</h2>
          <p>
            Our web engineering practice is specifically designed for ambitious organizations that have outgrown off-the-shelf website solutions and require custom digital infrastructure:
          </p>
          <div className={styles.gridCards}>
            <div className={styles.card}>
              <h3>Mid-Market &amp; Enterprise Corporations</h3>
              <p>Industrial manufacturers, chemical producers, and logistics providers needing authoritative digital platforms to showcase complex capabilities and secure global trade partnerships.</p>
            </div>
            <div className={styles.card}>
              <h3>Healthcare &amp; Clinical Networks</h3>
              <p>Hospitals, diagnostic chains, and medical specialists requiring patient trust indicators, secure consultation inquiry workflows, and frictionless mobile navigation.</p>
            </div>
            <div className={styles.card}>
              <h3>Educational &amp; Training Institutes</h3>
              <p>Colleges, professional academies, and ed-tech companies needing modular course catalogues, student lead capture funnels, and multimedia curriculum displays.</p>
            </div>
            <div className={styles.card}>
              <h3>Professional &amp; Financial Services</h3>
              <p>Wealth advisory firms, chartered accountancies, and legal practices requiring institutional credibility, encrypted inquiry forms, and high-converting landing pages.</p>
            </div>
          </div>

          <h2>What We Deliver: Comprehensive Technical Scope</h2>
          <p>
            When you partner with Bizleap Development, you receive an end-to-end web platform delivered with production-grade engineering standards:
          </p>
          <ul>
            <li>
              <strong>Custom Full-Stack Architecture:</strong> Frontend interfaces built with React and Next.js App Router, coupled with secure Node.js microservices and relational or document database integration where dynamic state is required.
            </li>
            <li>
              <strong>Server-Side Rendering &amp; Static Generation:</strong> Pre-rendered DOM structures that serve complete HTML content instantaneously to both users and search engine crawlers, eliminating blank-screen loading states.
            </li>
            <li>
              <strong>Mobile-First Fluid Interfaces:</strong> Responsive layouts engineered across standard breakpoints (320px to 4K ultra-wide) ensuring effortless usability across smartphones, tablets, and desktop workstations.
            </li>
            <li>
              <strong>Technical SEO &amp; Schema Integration:</strong> Native implementation of self-referencing canonical URLs, automated XML sitemaps, Open Graph metadata, and rich Schema.org structured data (Organization, LocalBusiness, BreadcrumbList, Service).
            </li>
            <li>
              <strong>Enterprise Security &amp; Compliance:</strong> Automated SSL certificate provisioning, Content Security Policy headers, sanitized form validation, and protection against common OWASP vulnerabilities.
            </li>
          </ul>

          <h2>Our Modern Technology Stack</h2>
          <p>
            We intentionally select technologies that offer proven stability, developer productivity, and optimal runtime performance:
          </p>
          <div className={styles.gridCards}>
            <div className={styles.card}>
              <h3>Frontend Framework</h3>
              <p>Next.js 15/16 and React 19 leveraging React Server Components, streaming SSR, and optimized client bundles.</p>
            </div>
            <div className={styles.card}>
              <h3>Type Safety &amp; Logic</h3>
              <p>100% strict TypeScript for predictable component contracts, eliminating runtime type errors and easing long-term code maintenance.</p>
            </div>
            <div className={styles.card}>
              <h3>Styling &amp; Animations</h3>
              <p>Modular CSS Modules and lightweight Framer Motion for hardware-accelerated, fluid micro-interactions without performance overhead.</p>
            </div>
            <div className={styles.card}>
              <h3>Cloud &amp; Edge Hosting</h3>
              <p>Deployment across global edge networks with instant caching, automated zero-downtime rollouts, and automatic asset compression.</p>
            </div>
          </div>

          <h2>Our 5-Stage Web Engineering Lifecycle</h2>
          <p>
            Every client build follows a structured, milestone-driven delivery process designed to prevent scope creep and ensure timely delivery:
          </p>
          <ul>
            <li><strong>Stage 1 — Discovery &amp; Strategy:</strong> We analyze your business requirements, customer journeys, target conversion funnels, and technical constraints to establish a clear architectural specification.</li>
            <li><strong>Stage 2 — Wireframing &amp; Interactive Prototyping:</strong> Our design team builds full-fidelity Figma prototypes of every key page, allowing your leadership team to validate UX and layouts before coding begins.</li>
            <li><strong>Stage 3 — Component Engineering &amp; Integration:</strong> Software engineers author clean, semantic TypeScript code, build reusable component libraries, and integrate backend APIs and lead delivery webhooks.</li>
            <li><strong>Stage 4 — QA, Performance Audits &amp; SEO Checks:</strong> Rigorous cross-device testing across iOS, Android, macOS, and Windows devices to achieve 90+ Google Lighthouse metrics for performance, accessibility, and SEO.</li>
            <li><strong>Stage 5 — Production Deployment &amp; Handoff:</strong> Seamless DNS configuration, edge CDN routing, SSL certification, search console registration, and administrative documentation.</li>
          </ul>

          <ProjectsWeBuilt serviceHref="/services/website-development-nagpur" />

          <h2>Website Scope, Pricing Factors &amp; Regional Coverage</h2>
          <p>
            Project investment depends on structural page count, bespoke UI/UX prototyping depth, CMS or administrative database requirements, third-party API/CRM integrations, and multilingual or compliance needs. Rather than forcing one-size-fits-all templates, we provide transparent milestone scopes tailored to each build—or you can preview indicative tiers using our{' '}
            <Link href="/tools/website-cost-calculator" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              Website &amp; App Cost Calculator
            </Link>.
          </p>
          <p>
            From our Nagpur studio on Wardha Road, we collaborate in-person across Nagpur and surrounding Vidarbha hubs (Wardha, Amravati, Chandrapur, Akola, Yavatmal, Bhandara, Gondia), as well as remotely across Pune, Mumbai, Maharashtra, and pan-India.
          </p>

          <h2>Explore Related Software Engineering Disciplines</h2>
          <p>
            Bizleap Development provides specialized engineering services that complement our custom website builds:
          </p>
          <ul>
            <li>
              <Link href="/services/software-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Custom Software &amp; SaaS Development in Nagpur
              </Link> — Tailored backend APIs, PostgreSQL databases, CRMs, and workflow automation.
            </li>
            <li>
              <Link href="/services/ecommerce-website-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                E-Commerce Website Development in Nagpur
              </Link> — High-volume storefronts, payment gateways, and inventory synchronization.
            </li>
            <li>
              <Link href="/services/mobile-app-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Mobile App Development in Nagpur
              </Link> — Cross-platform iOS and Android mobile engineering using React Native and Flutter.
            </li>
            <li>
              <Link href="/services/ui-ux-design-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                UI/UX Design Services in Nagpur
              </Link> — User research, interactive wireframing, and conversion-centred Figma design systems.
            </li>
            <li>
              <Link href="/services/nextjs-development" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Next.js Development Company
              </Link> — Specialized enterprise Next.js App Router engineering and legacy platform modernizations.
            </li>
            <li>
              <Link href="/industries" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Industries We Serve
              </Link> — Architecture patterns tailored for retail, healthcare, education, and B2B corporations.
            </li>
          </ul>

          <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '12px', border: '1px solid #eaeaea' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', fontWeight: 700 }}>Looking for Search Engine Optimization or Paid Campaigns?</h3>
            <p style={{ margin: 0, fontSize: '0.925rem', color: '#555', lineHeight: 1.6 }}>
              Bizleap Development specializes exclusively in software, web, and mobile app engineering. For specialized SEO audits, Google Ads management, Meta performance marketing, and creative campaigns, our clients partner with our sister agency{' '}
              <a 
                href={SOCIAL_LINKS.marketingPartner} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}
              >
                BizLeap Digital Marketing Partner (bizleap.in)
              </a>.
            </p>
          </div>

          <div className={styles.ctaRow} style={{ marginTop: '3rem' }}>
            <Link href="/contact?service=website-development" className={styles.primaryCta}>
              Start Your Nagpur Website Project
            </Link>
            <Link href="/tools/website-cost-calculator" className={styles.secondaryCta}>
              Estimate Project Budget
            </Link>
          </div>
        </article>

        {/* 6 Rendered FAQs with matching FAQPage Schema */}
        <div style={{ marginTop: '4rem' }}>
          <FAQSection
            faqs={websiteFaqs}
            title={
              <>
                Website Development <span className={styles.accentText}>FAQs</span>
              </>
            }
            subtitle="Common questions about our website engineering technologies, timelines, and delivery process in Nagpur."
            id="website-faq"
            renderSchema={true}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
