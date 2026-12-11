import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import AeoQuickAnswer from '@/components/seo/AeoQuickAnswer';
import { SITE_URL, BRAND_NAME } from '@/config/site';
import styles from '../services/service-page.module.css';

export const metadata: Metadata = {
  title: 'Industries We Build For | Web & App Solutions | BizDevelopment',
  description:
    'Explore custom website, software, and e-commerce builds by industry across fashion retail, healthcare, pharmacy, education, B2B chemicals, and interior design.',
  alternates: {
    canonical: '/industries',
  },
  openGraph: {
    title: 'Industries We Build For | Web & App Solutions | BizDevelopment',
    description:
      'Explore custom website, software, and e-commerce builds by industry across fashion retail, healthcare, pharmacy, education, B2B chemicals, and interior design.',
    url: `${SITE_URL}/industries`,
    type: 'website',
    siteName: BRAND_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries We Build For | Web & App Solutions | BizDevelopment',
    description:
      'Explore custom website, software, and e-commerce builds by industry across fashion retail, healthcare, pharmacy, education, B2B chemicals, and interior design.',
  },
};

const industryVerticals = [
  {
    name: 'Fashion, Apparel & D2C Commerce',
    summary:
      'Custom e-commerce storefronts with category lookbooks, wishlist state, persistent cart drawers, PDF invoice generation, Cloudinary image pipelines, and Razorpay checkout.',
    primaryService: {
      label: 'E-Commerce Website Development in Nagpur',
      href: '/services/ecommerce-website-development-nagpur',
    },
    caseStudies: [
      { label: 'MIRAYA by Garima', href: '/work/miraya' },
      { label: 'SUKO Corporate Wear', href: '/work/suko' },
      { label: 'Rajwadi Rajputi Poshak', href: '/work/rajwadi' },
      { label: 'MYSA Luxury Apparel', href: '/work/mysa' },
    ],
  },
  {
    name: 'Healthcare, Pharmacy & Nutrition',
    summary:
      'Online pharmacy and B2B wholesale medicine portals with prescription upload workflows, dietary nutrition bundle stores, clinic appointment scheduling, and role-based order management.',
    primaryService: {
      label: 'Custom Software & E-Commerce Engineering',
      href: '/services/software-development-nagpur',
    },
    caseStudies: [
      { label: 'Genekon Pharmacy & Wholesale', href: '/work/genekon' },
      { label: 'Form 6 Nutrition Platform', href: '/work/form-6' },
      { label: 'Miles Along Smiles', href: '/work/miles-along-smiles' },
    ],
  },
  {
    name: 'Education, Training & Ed-Tech Institutes',
    summary:
      'Course catalog architectures, module curriculum pages, video streaming interfaces, reference glossaries, photo galleries, and student admission inquiry funnels.',
    primaryService: {
      label: 'Website Development Company in Nagpur',
      href: '/services/website-development-nagpur',
    },
    caseStudies: [
      { label: 'ASMA Training Institute', href: '/work/asma' },
      { label: 'Shutter School', href: '/work/shutter-school' },
    ],
  },
  {
    name: 'Industrial Manufacturing, Chemicals & Financial Advisory',
    summary:
      'Structured B2B product catalogs, chemical glossaries, interactive global export maps, request-for-quote workflows, and institutional financial advisory portals.',
    primaryService: {
      label: 'Next.js & Corporate Web Engineering',
      href: '/services/nextjs-development',
    },
    caseStudies: [
      { label: 'Chemora Life Science', href: '/work/chemora' },
      { label: 'Wealth Acumen Advisory', href: '/work/wealth-acumen' },
    ],
  },
  {
    name: 'Interior Architecture, Real Estate & Design Studios',
    summary:
      'Interactive room-by-room cost calculators, visual residential project showcases, automated consultation booking workflows, and SMS/email inquiry dispatch.',
    primaryService: {
      label: 'UI/UX Design Company in Nagpur',
      href: '/services/ui-ux-design-nagpur',
    },
    caseStudies: [{ label: 'Art Interiorz Studio', href: '/work/art-interiorz' }],
  },
  {
    name: 'Jewellery, Hospitality, Bakery & Fleet Mobility',
    summary:
      'Luxury catalogue browsing with store appointment requests, hotel room tour & reservation inquiries, bakery ordering experiences, and route dispatch inquiry interfaces.',
    primaryService: {
      label: 'Mobile App & E-Commerce Engineering',
      href: '/services/mobile-app-development-nagpur',
    },
    caseStudies: [
      { label: 'Oswal Jewellers', href: '/work/oswal-jewellers' },
      { label: 'MMM Hotels & Resorts', href: '/work/mmm-hotels' },
      { label: 'Taubys Bakery & Cafe', href: '/work/taubys' },
      { label: 'Urbania Crysta Taxi', href: '/work/urban-taxi' },
    ],
  },
];

export default function IndustriesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/industries#webpage`,
    name: 'Industries Served by BizDevelopment',
    url: `${SITE_URL}/industries`,
    description:
      'Overview of industries supported by BizDevelopment across Nagpur, Vidarbha, Maharashtra, and India with real portfolio case studies.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <main className={styles.contentWrapper}>
        <Breadcrumbs items={[{ name: 'Industries', url: '/industries' }]} />

        <header className={styles.hero}>
          <span className={styles.badge}>Industry Applications • Nagpur &amp; India</span>
          <h1 className={styles.title}>Industries We Build For</h1>
          <p className={styles.lead}>
            From D2C fashion apparel and wholesale pharmacies to manufacturing exporters and training academies, Bizleap Development tailors each web, mobile, and software architecture around real domain workflows—backed by deployed case studies.
          </p>
          <div className={styles.ctaRow}>
            <Link href="/contact" className={styles.primaryCta}>
              Discuss Your Industry Build
            </Link>
            <Link href="/tools/website-cost-calculator" className={styles.secondaryCta}>
              Estimate Project Scope
            </Link>
          </div>
        </header>

        <article className={styles.bodyContent}>
          <AeoQuickAnswer
            question="Which Development Solutions Suit Startups vs. Established Businesses Across Sectors?"
            answer="Early-stage startups typically launch fastest with focused corporate websites, React + Vite SaaS/D2C MVPs (`Form 6 / NutriHue`), or UI/UX prototypes, while established retail, healthcare, manufacturing, and multi-branch firms rely on Next.js storefronts (`MIRAYA`, `Genekon`), custom B2B catalogs (`Chemora`), and integrated CRM/automation portals."
            table={{
              caption: 'Recommended digital solution architectures by industry vertical and company stage',
              headers: ['Industry Sector', 'Startup / MVP Focus', 'Established Enterprise Architecture', 'Portfolio Reference'],
              rows: [
                ['Fashion & Apparel', 'Focused D2C catalog + Razorpay checkout', 'Multi-collection Next.js + Cloudinary + admin ERP sync', 'MIRAYA, SUKO'],
                ['Healthcare & Pharmacy', 'Dietary / supplement portal + account tracking', 'B2B wholesale ordering, prescription upload, Drizzle/PG', 'Genekon, Form 6'],
                ['Education & Training', 'Fast responsive course catalog + inquiry forms', 'Curriculum portals, module video UX & CRM lead routing', 'ASMA'],
                ['Industrial & Chemicals', 'Structured B2B product sheet & RFQ portal', 'Global export reach map, filterable glossary & Zustand UI', 'Chemora'],
                ['Design & Architecture', 'Interactive portfolio showcase + room estimator', 'Custom quote calculator + Twilio SMS & email workflows', 'Art Interiorz'],
              ],
            }}
          />

          <h2>Sector-Specific Architectures Backed by Real Builds</h2>
          <p>
            Rather than duplicating generic templates across sectors, we engineer workflows specific to each industry&apos;s regulatory, operational, and conversion requirements. Review verified project examples per vertical below:
          </p>

          <div className={styles.gridCards}>
            {industryVerticals.map((vertical) => (
              <div
                key={vertical.name}
                className={styles.card}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
              >
                <div>
                  <h3>{vertical.name}</h3>
                  <p>{vertical.summary}</p>
                  <div style={{ marginTop: '1rem' }}>
                    <strong style={{ fontSize: '0.85rem', color: '#111', display: 'block', marginBottom: '0.4rem' }}>
                      Case Studies:
                    </strong>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.9rem' }}>
                      {vertical.caseStudies.map((cs) => (
                        <li key={cs.href} style={{ marginBottom: '0.25rem' }}>
                          <Link href={cs.href} style={{ color: '#111', textDecoration: 'underline', fontWeight: 500 }}>
                            {cs.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid #eaeaea' }}>
                  <Link
                    href={vertical.primaryService.href}
                    style={{ color: '#111', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'underline' }}
                  >
                    {vertical.primaryService.label} →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <h2>Building for Emerging Businesses in Nagpur, Vidarbha &amp; Maharashtra</h2>
          <p>
            Businesses across Central India—spanning retail hubs in Sitabuldi and Wardha Road, healthcare corridors in Dhantoli, industrial units in Hingna and Butibori MIDC, and trading enterprises across Wardha, Amravati, Akola, and Chandrapur—increasingly require dependable custom platforms over brittle site builders.
          </p>

          <div className={styles.ctaRow} style={{ marginTop: '2.5rem' }}>
            <Link href="/contact" className={styles.primaryCta}>
              Request Architecture Consultation
            </Link>
            <Link href="/work" className={styles.secondaryCta}>
              Browse All Case Studies
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
