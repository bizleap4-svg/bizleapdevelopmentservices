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
  title: 'Custom Software Development Company Nagpur | Bizleap Development',
  description:
    'Custom software development company in Nagpur. We engineer SaaS platforms, CRM tools, REST APIs, PostgreSQL systems, and workflow automation for businesses.',
  alternates: {
    canonical: '/services/software-development-nagpur',
  },
  openGraph: {
    title: 'Custom Software Development Company Nagpur | Bizleap Development',
    description:
      'Custom software development company in Nagpur. We engineer SaaS platforms, CRM tools, REST APIs, PostgreSQL systems, and workflow automation for businesses.',
    url: `${SITE_URL}/services/software-development-nagpur`,
    type: 'website',
    siteName: BRAND_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development Company Nagpur | Bizleap Development',
    description:
      'Custom software development company in Nagpur. We engineer SaaS platforms, CRM tools, REST APIs, PostgreSQL systems, and workflow automation for businesses.',
  },
};

const softwareFaqs: FAQ[] = [
  {
    question: 'What types of custom software does Bizleap Development build in Nagpur?',
    answer: 'We engineer full-stack web software, multi-role B2B portals, administrative inventory and order dashboards, custom SaaS MVPs, quote and cost-estimation workflows, automated PDF invoice generators, and REST API backends backed by PostgreSQL or MongoDB.',
  },
  {
    question: 'When should a business invest in custom software instead of spreadsheets or generic SaaS?',
    answer: 'When off-the-shelf tools force manual workarounds across GST billing, B2B wholesale approvals, multi-warehouse inventory sync, customer portals, or specialized compliance workflows, custom software centralizes operations in one maintainable platform without recurring per-seat SaaS license lock-in.',
  },
  {
    question: 'What backend frameworks and databases do you use for custom software?',
    answer: 'Our production software builds run primarily on TypeScript, Node.js, Express, and Next.js Server Actions, paired with Prisma ORM or Drizzle ORM on PostgreSQL / Neon serverless databases, as well as MongoDB with Mongoose where document schemas fit better.',
  },
  {
    question: 'Can you integrate custom software with payment gateways, SMS, email, and third-party APIs?',
    answer: 'Yes. We integrate Razorpay and Stripe payment webhooks, Google OAuth and JWT authentication, Cloudinary asset pipelines, automated transactional emails via Resend or Nodemailer, and SMS workflows via Twilio alongside custom ERP/CRM webhooks.',
  },
  {
    question: 'Do you serve businesses across Vidarbha and Maharashtra outside Nagpur?',
    answer: 'Yes. From our Wardha Road studio in Nagpur, we work with businesses across Wardha, Amravati, Chandrapur, Akola, Pune, Mumbai, and across India through structured milestone sprints and weekly stakeholder demos.',
  },
  {
    question: 'Who owns the source code and database schema after delivery?',
    answer: 'Upon project completion and final milestone settlement, the client owns the full source code repository, relational database schema migrations, and API documentation cleanly with zero vendor lock-in.',
  },
  {
    question: 'How long does custom software development take from scoping to release?',
    answer: 'Focused operational portals, quoting tools, and SaaS MVPs typically deliver their initial production release in 5 to 10+ weeks depending on role complexity, relational database entities, and third-party API integrations. Larger systems ship in iterative two-week milestone sprints.',
  },
];

export default function SoftwareDevelopmentNagpurPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/software-development-nagpur#service`,
    name: 'Custom Software Development Company in Nagpur',
    url: `${SITE_URL}/services/software-development-nagpur`,
    serviceType: 'Custom Software & SaaS Development',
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
      'Custom software engineering, B2B SaaS portals, CRM workflow systems, Express REST APIs, and PostgreSQL/MongoDB backends in Nagpur, Maharashtra.',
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
            { name: 'Software Development Nagpur', url: '/services/software-development-nagpur' },
          ]}
        />

        <header className={styles.hero}>
          <span className={styles.badge}>Custom Software &amp; SaaS Engineering • Nagpur, Maharashtra</span>
          <h1 className={styles.title}>Custom Software Development Company in Nagpur</h1>
          <p className={styles.lead}>
            Bizleap Development engineers custom software platforms, B2B operations portals, SaaS MVPs, REST APIs, and workflow automation systems for organizations across Nagpur, Vidarbha, and India. We turn fragmented spreadsheets and manual processes into structured, role-based software built on TypeScript, Node.js, PostgreSQL, and Next.js.
          </p>
          <div className={styles.ctaRow}>
            <Link href="/contact?service=software-development" className={styles.primaryCta}>
              Discuss Your Software Architecture
            </Link>
            <Link href="/tools/website-cost-calculator" className={styles.secondaryCta}>
              Estimate Software Budget
            </Link>
          </div>
        </header>

        <article className={styles.bodyContent}>
          <AeoQuickAnswer
            question="When Should a Business Choose Custom Software Development Over Off-the-Shelf SaaS?"
            answer="Businesses should build custom software when multi-role approvals, B2B dealer pricing, GST/inventory rules, or API automation cannot fit rigid off-the-shelf SaaS subscriptions without manual spreadsheets. Custom B2B portals, CRMs, and SaaS MVPs built on Node.js and PostgreSQL typically span 5 to 10+ weeks."
            table={{
              caption: 'Custom Software Engineering vs Off-the-Shelf SaaS Comparison',
              headers: ['Decision Factor', 'Custom Software (Node / PostgreSQL / React)', 'Off-the-Shelf SaaS Tooling'],
              rows: [
                ['Workflow Fit', 'Matches exact regional taxes, approvals, and user permissions', 'Requires adapting company operations to fixed vendor templates'],
                ['Long-Term Cost Model', 'One-time milestone build cost plus low cloud hosting', 'Per-seat / per-user recurring monthly subscription growth'],
                ['API & System Control', 'Direct REST/webhook integration with existing gateways and ERPs', 'Limited to vendor-supported connectors and tier limits'],
                ['Intellectual Property', 'Full database schema and source code owned by your organization', 'Data and business logic remain inside the vendor platform'],
              ],
            }}
          />

          <h2>Engineering Operational Software Around Your Real Workflows</h2>
          <p>
            Generic off-the-shelf SaaS software rarely matches how regional wholesalers, healthcare providers, educational academies, and manufacturing businesses actually operate. Teams end up managing scattered spreadsheets, manual WhatsApp approvals, disconnected billing tools, and duplicate data entry.
          </p>
          <p>
            At Bizleap Development in Nagpur, we design and build full-stack custom software tailored cleanly to your exact permissions, tax rules, approval steps, and reporting workflows—giving your team a reliable centralized system you fully own.
          </p>

          <h2>Software Systems &amp; Automation Solutions We Build</h2>
          <p>
            Our custom software practice serves growing SMEs, industrial wholesalers, service businesses, and SaaS founders:
          </p>
          <div className={styles.gridCards}>
            <div className={styles.card}>
              <h3>B2B Portals &amp; Wholesale Systems</h3>
              <p>Business account registration, wholesale pricing rules, bulk order approvals, prescription or compliance upload workflows, and customer dashboards.</p>
            </div>
            <div className={styles.card}>
              <h3>SaaS MVPs &amp; Multi-Tenant Web Apps</h3>
              <p>Type-safe Next.js frontends backed by Express APIs, Google OAuth &amp; JWT authentication, subscription billing hooks, and role-based access control.</p>
            </div>
            <div className={styles.card}>
              <h3>Custom CRM &amp; Inquiry Calculators</h3>
              <p>Interactive quoting engines, automated consultation booking workflows, Twilio SMS alerts, and transactional email notifications via Resend or Nodemailer.</p>
            </div>
            <div className={styles.card}>
              <h3>REST APIs, Databases &amp; Invoicing</h3>
              <p>Normalized PostgreSQL &amp; MongoDB schemas with Zod request validation, Helmet security middleware, rate limiting, and automated PDF invoice or barcode generation.</p>
            </div>
          </div>

          <h2>What We Deliver: Production Engineering Standards</h2>
          <ul>
            <li>
              <strong>Relational &amp; Document Data Architecture:</strong> Strongly typed database schemas modeled with Prisma ORM or Drizzle ORM on PostgreSQL / Neon, or Mongoose on MongoDB.
            </li>
            <li>
              <strong>API Security &amp; Validation:</strong> Strict request validation via Zod, password hashing with bcryptjs, JWT/OAuth session handling, Helmet security headers, and express-rate-limit protection.
            </li>
            <li>
              <strong>Admin Control Dashboards:</strong> Dedicated administrative views covering inventory management, order state workflows, customer accounts, offers, and operational reporting.
            </li>
            <li>
              <strong>Document &amp; Communication Automation:</strong> Automated PDF/invoice rendering (PDFKit, jsPDF), Cloudinary asset management, transactional email pipelines, and SMS alerts.
            </li>
          </ul>

          <h2>Our Verified Software Engineering Stack</h2>
          <div className={styles.gridCards}>
            <div className={styles.card}>
              <h3>Application Frontend</h3>
              <p>Next.js App Router, React 19, TypeScript, Tailwind CSS, TanStack React Query, and Zustand state management.</p>
            </div>
            <div className={styles.card}>
              <h3>Backend &amp; API Layer</h3>
              <p>Node.js, Express, REST endpoints, WebSockets, Zod validation, and clean authentication middleware.</p>
            </div>
            <div className={styles.card}>
              <h3>Databases &amp; ORMs</h3>
              <p>PostgreSQL (Neon serverless / standard instances) via Prisma ORM or Drizzle ORM, plus MongoDB with Mongoose.</p>
            </div>
            <div className={styles.card}>
              <h3>Testing &amp; Deployment</h3>
              <p>Vercel &amp; Render production setups, environment isolation, build verification, and ongoing SLA maintenance plans.</p>
            </div>
          </div>

          <h2>Pricing Factors &amp; Delivery Coverage in Vidarbha &amp; Maharashtra</h2>
          <p>
            Custom software budgets depend on user role complexity, database entities, external integrations (payment gateways, SMS, email, webhooks), reporting or PDF exports, and migration requirements. Get an indicative planning range with our{' '}
            <Link href="/tools/website-cost-calculator" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
              Software &amp; App Cost Calculator
            </Link>. We collaborate directly across Nagpur, Wardha, Amravati, Chandrapur, Akola, Pune, Mumbai, and pan-India.
          </p>

          <ProjectsWeBuilt slugs={['genekon', 'miraya', 'suko', 'art-interiorz']} />

          <h2>Explore Related Engineering Disciplines</h2>
          <ul>
            <li>
              <Link href="/services/website-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Website Development Company in Nagpur
              </Link> — Authoritative corporate web portals and business websites.
            </li>
            <li>
              <Link href="/services/nextjs-development" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Next.js Development Company
              </Link> — App Router architecture, Server Components, and technical migrations.
            </li>
            <li>
              <Link href="/services/ecommerce-website-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                E-Commerce Website Development in Nagpur
              </Link> — D2C and B2B wholesale storefronts integrated with Razorpay.
            </li>
            <li>
              <Link href="/services/mobile-app-development-nagpur" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Mobile App Development in Nagpur
              </Link> — iOS and Android companion apps synced with custom APIs.
            </li>
            <li>
              <Link href="/industries" style={{ color: '#111', fontWeight: 600, textDecoration: 'underline' }}>
                Industries We Build For
              </Link> — Vertical patterns in healthcare, retail commerce, education, and B2B industry.
            </li>
          </ul>

          <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '12px', border: '1px solid #eaeaea' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', fontWeight: 700 }}>Looking for Growth Marketing or Lead Generation?</h3>
            <p style={{ margin: 0, fontSize: '0.925rem', color: '#555', lineHeight: 1.6 }}>
              Bizleap Development focuses strictly on software, web, and mobile engineering. For SEO, Meta Ads, and Google Ads growth campaigns, partner with our affiliated agency{' '}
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
            <Link href="/contact?service=software-development" className={styles.primaryCta}>
              Start Your Software Project
            </Link>
            <Link href="/services" className={styles.secondaryCta}>
              View All Services
            </Link>
          </div>
        </article>

        <div style={{ marginTop: '4rem' }}>
          <FAQSection
            faqs={softwareFaqs}
            title={
              <>
                Software Development <span className={styles.accentText}>FAQs</span>
              </>
            }
            subtitle="Common questions about custom software engineering, SaaS builds, APIs, and databases in Nagpur."
            id="software-faq"
            renderSchema={true}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
