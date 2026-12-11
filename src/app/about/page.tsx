import { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import {
  SITE_URL,
  LEGAL_NAME,
  ADDRESS,
  SOCIAL_LINKS,
  VERIFIED_CONTRIBUTORS,
} from '@/config/site';
import styles from '../services/service-page.module.css';

export const metadata: Metadata = {
  title: 'About BizDevelopment | Website & App Engineering by Bizleap',
  description:
    'Learn about Bizleap Development (BizDevelopment), the website, software, and app development division of Bizleap INC in Nagpur, Maharashtra.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About BizDevelopment | Website & App Engineering by Bizleap',
    description:
      'Learn about Bizleap Development (BizDevelopment), the website, software, and app development division of Bizleap INC in Nagpur, Maharashtra.',
    url: `${SITE_URL}/about`,
    type: 'website',
    siteName: 'BizDevelopment',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About BizDevelopment | Website & App Engineering by Bizleap',
    description:
      'Learn about Bizleap Development (BizDevelopment), the website, software, and app development division of Bizleap INC in Nagpur, Maharashtra.',
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#webpage`,
    name: 'About BizDevelopment',
    url: `${SITE_URL}/about`,
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    mainEntity: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'BizDevelopment',
      alternateName: 'Bizleap Development Services',
      legalName: LEGAL_NAME,
      url: `${SITE_URL}/`,
      parentOrganization: {
        '@type': 'Organization',
        '@id': SOCIAL_LINKS.parentOrgId,
        name: LEGAL_NAME,
        url: SOCIAL_LINKS.marketingPartner,
      },
      employee: {
        '@type': 'Person',
        '@id': VERIFIED_CONTRIBUTORS.praveer.id,
        name: VERIFIED_CONTRIBUTORS.praveer.name,
        url: VERIFIED_CONTRIBUTORS.praveer.url,
        jobTitle: VERIFIED_CONTRIBUTORS.praveer.jobTitle,
        sameAs: VERIFIED_CONTRIBUTORS.praveer.sameAs,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS.streetAddress,
        addressLocality: ADDRESS.addressLocality,
        addressRegion: ADDRESS.addressRegion,
        postalCode: ADDRESS.postalCode,
        addressCountry: ADDRESS.addressCountry,
      },
    },
  };

  return (
    <div className={styles.pageContainer}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <main className={styles.contentWrapper}>
        <Breadcrumbs items={[{ name: 'About Us', url: '/about' }]} />

        <header className={styles.hero}>
          <span className={styles.badge}>Our Studio • Nagpur, Maharashtra</span>
          <h1 className={styles.title}>About BizDevelopment</h1>
          <p className={styles.lead}>
            BizDevelopment (operating as <strong>Bizleap Development</strong>) is the specialized website, custom software, and mobile application development division of <strong>{LEGAL_NAME}</strong>, located at {ADDRESS.streetAddress}, {ADDRESS.addressLocality}, {ADDRESS.addressRegion} {ADDRESS.postalCode}. We build scalable digital infrastructure for businesses across Nagpur, Vidarbha, Maharashtra, and India.
          </p>
        </header>

        <article className={styles.bodyContent}>
          <h2>Engineering Excellence Rooted in Central India</h2>
          <p>
            Headquartered in Nagpur, Maharashtra, Bizleap Development bridges the gap between modern UI/UX design systems and reliable full-stack software engineering. Instead of assembling bloated generic templates, our engineering team builds custom web platforms, database-backed commerce systems, and mobile applications on Next.js, React, TypeScript, Express, Prisma, Drizzle, and PostgreSQL.
          </p>
          <p>
            Every public platform we engineer is built with server-rendered or cleanly structured routes, strong technical SEO hygiene, security middleware, and responsive performance across mobile and desktop devices.
          </p>

          <div className={styles.gridCards}>
            <div className={styles.card}>
              <h3>Nagpur Headquarters</h3>
              <p>{ADDRESS.streetAddress}, {ADDRESS.addressLocality}, {ADDRESS.addressRegion} {ADDRESS.postalCode}, India.</p>
            </div>
            <div className={styles.card}>
              <h3>Engineering Disciplines</h3>
              <p>Custom websites, Next.js applications, full-stack software &amp; APIs, iOS &amp; Android mobile apps, UI/UX systems, and e-commerce platforms.</p>
            </div>
            <div className={styles.card}>
              <h3>Regional &amp; National Reach</h3>
              <p>Serving local businesses in Nagpur and across Vidarbha (Wardha, Amravati, Chandrapur, Akola), Maharashtra (Pune, Mumbai), and remote clients pan-India.</p>
            </div>
          </div>

          <h2>Three-Domain Ecosystem: Clear Division of Capabilities</h2>
          <p>
            To keep search intent and client responsibilities clear, engineering, marketing, and individual consulting operate across three dedicated web properties:
          </p>
          <ul>
            <li>
              <strong>Software &amp; Web Engineering (<a href={SITE_URL}>{SITE_URL}</a>):</strong> BizDevelopment focuses strictly on custom website development, bespoke web/mobile software engineering, e-commerce storefronts, and UI/UX design systems.
            </li>
            <li>
              <strong>Digital Marketing &amp; Growth (<a href={SOCIAL_LINKS.marketingPartner} target="_blank" rel="noopener noreferrer">bizleap.in</a>):</strong> Affiliated division handling SEO campaigns, Meta Ads, Google Ads management, social media strategy, branding, and performance media.
            </li>
            <li>
              <strong>Technical Consulting &amp; Performance Contributors:</strong> Includes individual practitioners such as{' '}
              <a
                href={VERIFIED_CONTRIBUTORS.praveer.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 600, textDecoration: 'underline', color: '#111' }}
              >
                {VERIFIED_CONTRIBUTORS.praveer.name} (Web Developer &amp; Performance Marketer)
              </a>{' '}
              (see his{' '}
              <a
                href="https://www.bizleap.in/authors/praveer-tarudkar"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 600, textDecoration: 'underline', color: '#111' }}
              >
                official Bizleap author profile
              </a>
              ), contributing across client web builds (including MIRAYA, SUKO, and Chemora) and paid acquisition workflows.
            </li>
          </ul>

          <h2>Our Core Engineering Principles</h2>
          <p>
            We adhere to four practical commitments across all software deliveries:
          </p>
          <ul>
            <li><strong>1. Performance First:</strong> Clean Next.js Server Components, optimized typography and media, and sub-second server response targets.</li>
            <li><strong>2. Code Maintainability:</strong> Typed TypeScript modules, normalized relational schemas (PostgreSQL with Prisma or Drizzle ORM), and documented REST APIs.</li>
            <li><strong>3. Direct Collaboration:</strong> Direct milestone communication with engineers from our Nagpur office or over structured remote sprints.</li>
            <li><strong>4. Factual Documentation:</strong> We publish verifiable technical architectures and case studies without fabricated conversion statistics or inflated claims.</li>
          </ul>

          <div className={styles.ctaRow} style={{ marginTop: '3rem' }}>
            <Link href="/contact" className={styles.primaryCta}>
              Connect with Our Engineering Team
            </Link>
            <Link href="/work" className={styles.secondaryCta}>
              Explore Our Portfolio
            </Link>
            <Link href="/industries" className={styles.secondaryCta}>
              Industries Served
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
