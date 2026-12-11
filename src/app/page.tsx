import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Terminal,
  Hexagon,
  Braces,
  Database,
  Cloud,
  Smartphone,
  Code,
  Lock,
  Bell,
  BarChart3,
  Store,
  CreditCard,
  Package,
  LayoutDashboard,
  Palette,
  Cpu,
  Layers,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MagneticWrapper from '@/components/ui/MagneticWrapper';
import AnimatedMarquee from '@/components/ui/AnimatedMarquee';
import FAQSection from '@/components/ui/FAQSection';
import LogoMarquee from '@/components/home/LogoMarquee';
import HomePortfolioShowcase from '@/components/home/HomePortfolioShowcase';
import { TrackedLink } from '@/components/analytics/TrackedLink';
import { SITE_URL, SOCIAL_LINKS, WEBSITE_NAME } from '@/config/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'BizDevelopment | Website, App & Software Development in Nagpur',
  description:
    'BizDevelopment (Bizleap Development) engineers custom websites, software systems, mobile apps, and e-commerce platforms in Nagpur, Vidarbha, and across India.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: WEBSITE_NAME,
    title: 'BizDevelopment | Website, App & Software Development in Nagpur',
    description:
      'BizDevelopment (Bizleap Development) engineers custom websites, software systems, mobile apps, and e-commerce platforms in Nagpur, Vidarbha, and across India.',
    images: [
      {
        url: '/images/bizleap_laptop_mockup.jpg',
        width: 1200,
        height: 630,
        alt: 'BizDevelopment by Bizleap - Website, App & Software Development in Nagpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BizDevelopment | Website, App & Software Development in Nagpur',
    description:
      'BizDevelopment (Bizleap Development) engineers custom websites, software systems, mobile apps, and e-commerce platforms in Nagpur, Vidarbha, and across India.',
    images: ['/images/bizleap_laptop_mockup.jpg'],
    creator: '@bizleap',
  },
};

export default function Home() {
  const homeWebPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: 'BizDevelopment | Website, App & Software Development in Nagpur',
    description:
      'BizDevelopment is the website, software, mobile app, and e-commerce engineering division of Bizleap in Nagpur, serving Vidarbha, Maharashtra, and India.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageSchema) }}
      />

      <main>
        {/* SPLIT SCREEN MINIMALIST HERO */}
        <section className={styles.heroSplit}>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero-video-poster.webp"
            className={styles.heroVideoBg}
            aria-hidden="true"
          >
            <source src="/hero-section-video-2.mp4" type="video/mp4" />
          </video>
          <div className={styles.heroSplitGrid}>
            <div className={styles.heroSplitLeft}>
              <div className={styles.heroBrandBadge}>
                <span className={styles.brandBadgeDot} />
                BizDevelopment by Bizleap
              </div>

              <h1 className={styles.heroSplitTitle}>
                Website, App &amp; <br />
                <span className={styles.accent}>E-Commerce Development</span> <br />
                in Nagpur
              </h1>

              <p className={styles.heroSplitSubline}>
                BizDevelopment is the website, software, and app development arm of Bizleap in Nagpur, operating as Bizleap Development. We engineer high-performance custom websites, Next.js applications, bespoke software systems, mobile apps, and scalable e-commerce platforms across Vidarbha, Maharashtra, and India.
              </p>

              <div className={styles.heroSplitButtons}>
                <MagneticWrapper>
                  <TrackedLink
                    href="/contact"
                    eventName="cta_click"
                    eventParams={{ location: 'home_hero', label: 'Start a Project' }}
                    className={styles.clayBtnPrimary}
                  >
                    Start a Project <ArrowRight size={18} aria-hidden="true" />
                  </TrackedLink>
                </MagneticWrapper>
                <MagneticWrapper>
                  <Link href="/work" className={styles.clayBtnSecondary}>
                    Explore Builds <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </MagneticWrapper>
              </div>
            </div>

            {/* Right column intentionally kept open for hero visual composition */}
            <div></div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <div
          style={{
            borderBottom: '1px solid var(--border-color)',
            borderTop: '1px solid var(--border-color)',
            padding: '2rem 0',
          }}
        >
          <div className={`container ${styles.trustStripContainer}`}>
            <div className={styles.trustStripLeft}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem',
                  justifyContent: 'center',
                }}
                className={styles.trustStripLineGroup}
              >
                <div style={{ width: '30px', height: '2px', backgroundColor: 'var(--accent-yellow)' }}></div>
                <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent-yellow)' }}></div>
              </div>
              <span className={styles.trustStripText}>TRUSTED BY AMBITIOUS BRANDS</span>
            </div>

            <div className={styles.trustStripMarquee}>
              <LogoMarquee />
            </div>
          </div>
        </div>

        {/* CORE SERVICES SECTION */}
        <section id="services" className={`container ${styles.servicesSection}`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              Full-Stack Engineering. <span className={styles.accentText}>Delivered with precision.</span>
            </h2>
            <p style={{ marginTop: '0.75rem', fontSize: '1.05rem', color: '#555', maxWidth: '750px' }}>
              Explore our core software disciplines engineered from our Nagpur development studio. Every project is custom-coded for maximum speed, security, and conversion impact.
            </p>
          </div>

          {/* Service 01: Website Development */}
          <div className={styles.serviceRow}>
            <div className={styles.serviceTextWrapper}>
              <div className={styles.serviceNumber}>01</div>
              <h3 className={styles.serviceTitle}>Full Stack Website Development</h3>
              <p className={styles.serviceCopy}>
                From authoritative corporate websites to complex enterprise web portals — strategy, responsive UI, frontend, backend API architecture, and cloud deployment under one roof.
              </p>
              <ul className={styles.serviceTags}>
                <li><Atom className={styles.tagIcon} aria-hidden="true" /> React</li>
                <li><Terminal className={styles.tagIcon} aria-hidden="true" /> Next.js</li>
                <li><Hexagon className={styles.tagIcon} aria-hidden="true" /> Node.js</li>
                <li><Braces className={styles.tagIcon} aria-hidden="true" /> REST &amp; GraphQL</li>
                <li><Database className={styles.tagIcon} aria-hidden="true" /> Databases</li>
                <li><Cloud className={styles.tagIcon} aria-hidden="true" /> Edge Cloud</li>
              </ul>
              <div className={styles.serviceActions}>
                <Link href="/services/website-development-nagpur" className={styles.btnPrimary}>
                  Website Development in Nagpur <ArrowUpRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
                <Link href="/contact?service=website-development" className={styles.btnSecondary}>
                  Discuss Your Project <ArrowRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.serviceVisual}>
              <Image
                src="/images/full_stack_final.png"
                alt="Full Stack Website Development Preview in Nagpur"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'contain',
                  transform: 'scale(1.15)',
                  transformOrigin: 'center',
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.05) brightness(1.05)',
                }}
              />
            </div>
          </div>

          {/* Service 02: Mobile App Development */}
          <div className={styles.serviceRow}>
            <div className={styles.serviceVisualDesktopFirst}>
              <Image
                src="/images/app_mockup_4k.jpg"
                alt="Cross-Platform Mobile App Development Preview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'contain',
                  transform: 'scale(1.6)',
                  transformOrigin: 'center',
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.05) brightness(1.05)',
                }}
              />
            </div>
            <div className={styles.serviceTextWrapper}>
              <div className={styles.serviceNumber}>02</div>
              <h3 className={styles.serviceTitle}>Mobile App Development</h3>
              <p className={styles.serviceCopy}>
                Intuitive iOS and Android applications designed around real user journeys. Built using React Native and Flutter for battery efficiency, offline data synchronization, and fluid animations.
              </p>
              <ul className={styles.serviceTags}>
                <li><Smartphone className={styles.tagIcon} aria-hidden="true" /> iOS &amp; Android</li>
                <li><Code className={styles.tagIcon} aria-hidden="true" /> React Native</li>
                <li><Cloud className={styles.tagIcon} aria-hidden="true" /> Cloud Sync</li>
                <li><Lock className={styles.tagIcon} aria-hidden="true" /> Secure Auth</li>
                <li><Bell className={styles.tagIcon} aria-hidden="true" /> Push Alerts</li>
                <li><BarChart3 className={styles.tagIcon} aria-hidden="true" /> App Analytics</li>
              </ul>
              <div className={styles.serviceActions}>
                <Link href="/services/mobile-app-development-nagpur" className={styles.btnPrimary}>
                  Mobile App Development in Nagpur <ArrowRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
                <Link href="/contact?service=mobile-app-development" className={styles.btnSecondary}>
                  Discuss Your App <ArrowRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.serviceVisualMobileFirst}>
              <Image
                src="/images/app_mockup_4k.jpg"
                alt="Mobile App Development Preview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'contain',
                  transform: 'scale(1.6)',
                  transformOrigin: 'center',
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.05) brightness(1.05)',
                }}
              />
            </div>
          </div>

          {/* Service 03: E-Commerce Development */}
          <div className={styles.serviceRow}>
            <div className={styles.serviceTextWrapper}>
              <div className={styles.serviceNumber}>03</div>
              <h3 className={styles.serviceTitle}>E-Commerce Website Development</h3>
              <p className={styles.serviceCopy}>
                High-converting digital storefronts with seamless browsing, multi-gateway payments (Razorpay, Stripe), automated inventory synchronization, and tailored administrative dashboards.
              </p>
              <ul className={styles.serviceTags}>
                <li><Store className={styles.tagIcon} aria-hidden="true" /> Custom Storefronts</li>
                <li><CreditCard className={styles.tagIcon} aria-hidden="true" /> Payment Gateways</li>
                <li><Package className={styles.tagIcon} aria-hidden="true" /> Inventory Sync</li>
                <li><LayoutDashboard className={styles.tagIcon} aria-hidden="true" /> Merchant Admin</li>
                <li><BarChart3 className={styles.tagIcon} aria-hidden="true" /> Revenue Tracking</li>
              </ul>
              <div className={styles.serviceActions}>
                <Link href="/services/ecommerce-website-development-nagpur" className={styles.btnPrimary}>
                  E-Commerce Development in Nagpur <ArrowRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
                <Link href="/contact?service=ecommerce-development" className={styles.btnSecondary}>
                  Build Your Store <ArrowRight className={styles.btnIcon} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={styles.serviceVisual}>
              <Image
                src="/images/laptop_perfect.jpg"
                alt="E-Commerce Storefront Laptop Preview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: 'contain',
                  transform: 'scale(1.5)',
                  transformOrigin: 'center',
                  mixBlendMode: 'multiply',
                  filter: 'contrast(1.1) brightness(1.1)',
                }}
              />
            </div>
          </div>

          {/* Specialized Disciplines Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              marginTop: '3rem',
            }}
          >
            <div
              style={{
                padding: '2.5rem',
                background: '#fafafa',
                borderRadius: '16px',
                border: '1px solid #eaeaea',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Palette size={24} color="var(--accent-yellow)" aria-hidden="true" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em', color: '#595959', textTransform: 'uppercase' }}>
                    Discipline 04
                  </span>
                </div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#111' }}>
                  UI/UX Interface &amp; Product Design
                </h3>
                <p style={{ color: '#555', fontSize: '0.98rem', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
                  User research, interactive Figma prototypes, design systems, and conversion-centred wireframes that guarantee intuitive usability before writing code.
                </p>
              </div>
              <Link
                href="/services/ui-ux-design-nagpur"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#111',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  fontSize: '0.95rem',
                }}
              >
                Explore UI/UX Design in Nagpur <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div
              style={{
                padding: '2.5rem',
                background: '#fafafa',
                borderRadius: '16px',
                border: '1px solid #eaeaea',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Cpu size={24} color="var(--accent-yellow)" aria-hidden="true" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em', color: '#595959', textTransform: 'uppercase' }}>
                    Discipline 05
                  </span>
                </div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#111' }}>
                  Enterprise Next.js Web Engineering
                </h3>
                <p style={{ color: '#555', fontSize: '0.98rem', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
                  App Router architecture, React Server Components (RSC), server-side rendering, sub-second TTFB, and legacy WordPress to Next.js migrations.
                </p>
              </div>
              <Link
                href="/services/nextjs-development"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#111',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  fontSize: '0.95rem',
                }}
              >
                Explore Next.js Development <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div
              style={{
                padding: '2.5rem',
                background: '#fafafa',
                borderRadius: '16px',
                border: '1px solid #eaeaea',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Layers size={24} color="var(--accent-yellow)" aria-hidden="true" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.05em', color: '#595959', textTransform: 'uppercase' }}>
                    Discipline 06
                  </span>
                </div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 700, margin: '0 0 0.75rem', color: '#111' }}>
                  Custom Software, SaaS &amp; APIs
                </h3>
                <p style={{ color: '#555', fontSize: '0.98rem', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
                  Express &amp; Node.js APIs, PostgreSQL &amp; MongoDB schemas, B2B admin panels, workflow automation, and invoice or inventory management systems.
                </p>
              </div>
              <Link
                href="/services/software-development-nagpur"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: '#111',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  fontSize: '0.95rem',
                }}
              >
                Explore Software Development <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className={styles.workSection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Selected builds. <span className={styles.accentText}>Engineered for impact.</span>
              </h2>
            </div>
          </div>

          <HomePortfolioShowcase />
        </section>

        {/* PROCESS */}
        <section id="process" className={`container ${styles.processSection}`}>
          <div className={styles.processList}>
            <div className={styles.processItem}>
              <div className={styles.processNum}>01</div>
              <div className={styles.processName}>Discover</div>
              <div className={styles.processDesc}>Understand business objectives and user architecture.</div>
            </div>
            <div className={styles.processItem}>
              <div className={styles.processNum}>02</div>
              <div className={styles.processName}>Design</div>
              <div className={styles.processDesc}>Shape responsive structure, UX and Figma prototypes.</div>
            </div>
            <div className={styles.processItem}>
              <div className={styles.processNum}>03</div>
              <div className={styles.processName}>Build</div>
              <div className={styles.processDesc}>Next.js frontend, secure backend and API integrations.</div>
            </div>
            <div className={styles.processItem}>
              <div className={styles.processNum}>04</div>
              <div className={styles.processName}>Test</div>
              <div className={styles.processDesc}>Core Web Vitals, cross-device QA and edge cases.</div>
            </div>
            <div className={styles.processItem}>
              <div className={styles.processNum}>05</div>
              <div className={styles.processName}>Launch</div>
              <div className={styles.processDesc}>Production deployment, caching and continuous support.</div>
            </div>
          </div>
        </section>

        {/* WHY BIZLEAP */}
        <section className={styles.whySection}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Built to ship. <span className={styles.accentText}>Not just impress.</span>
              </h2>
            </div>

            <div className={styles.whyBentoGrid}>
              <div className={styles.whyBentoCard}>
                <div className={styles.whyBentoText}>
                  <div className={styles.whyBentoNum}>01 <span className={styles.whyBentoLine}></span></div>
                  <h3>Performance <br />First</h3>
                  <p>We engineer fast experiences built for conversion. Speed is an architectural foundation, not an afterthought.</p>
                </div>
                <div className={styles.whyBentoImage}>
                  <Image
                    src="/images/6d52a478-a5af-4655-8f90-a713fc037488.png"
                    alt="Performance First Engineering"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectPosition: '25% center' }}
                  />
                </div>
              </div>

              <div className={styles.whyBentoCard}>
                <div className={styles.whyBentoText}>
                  <div className={styles.whyBentoNum}>02 <span className={styles.whyBentoLine}></span></div>
                  <h3>Scalable <br />Architecture</h3>
                  <p>Built on modern TypeScript, React, and relational database stacks designed to scale as your business grows.</p>
                </div>
                <div className={styles.whyBentoImage}>
                  <Image
                    src="/images/c7797984-b560-4f3a-9225-97d1cf10a680.png"
                    alt="Scalable Architecture"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover', objectPosition: '80% center' }}
                  />
                </div>
              </div>

              <div className={styles.whyBentoCard}>
                <div className={styles.whyBentoText}>
                  <div className={styles.whyBentoNum}>03 <span className={styles.whyBentoLine}></span></div>
                  <h3>Collaborative <br />Process</h3>
                  <p>We work closely with your team at every stage — keeping communication clear, transparent, and goal-driven.</p>
                </div>
                <div className={styles.whyBentoImage}>
                  <Image
                    src="/images/custom_clear.jpg"
                    alt="Collaborative Engineering Process"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className={styles.whyBentoCard}>
                <div className={styles.whyBentoText}>
                  <div className={styles.whyBentoNum}>04 <span className={styles.whyBentoLine}></span></div>
                  <h3>Ongoing <br />Support</h3>
                  <p>From launch to growth, we stay with you — ensuring smooth operations, regular updates, and proactive maintenance.</p>
                </div>
                <div className={styles.whyBentoImage}>
                  <Image
                    src="/images/fd23e046-033c-4a44-b8e2-738c5feef6a8.png"
                    alt="Ongoing Maintenance and Support"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectPosition: '60% center' }}
                  />
                </div>
              </div>
            </div>

            {/* About, Planning Tools & Marketing Partner Contextual Strip */}
            <div
              style={{
                marginTop: '3.5rem',
                padding: '2rem',
                background: '#f8f9fa',
                borderRadius: '16px',
                border: '1px solid #eaeaea',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '660px' }}>
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem', fontWeight: 700, color: '#111' }}>
                  Need Full-Funnel Digital Growth or Budget Planning?
                </h3>
                <p style={{ margin: 0, color: '#555', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  BizDevelopment (operating as Bizleap Development) focuses strictly on software, website, and mobile app engineering across Nagpur, Vidarbha, and India. For specialized SEO audits, Google Ads, and Meta performance marketing, our clients partner with our affiliated division{' '}
                  <a
                    href={SOCIAL_LINKS.marketingPartner}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#000', fontWeight: 600, textDecoration: 'underline' }}
                  >
                    BizLeap Digital Marketing Partner (bizleap.in)
                  </a>.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link
                  href="/tools/website-cost-calculator"
                  style={{
                    padding: '0.75rem 1.35rem',
                    background: '#ffffff',
                    border: '1px solid #d4d4d8',
                    borderRadius: '8px',
                    color: '#111',
                    fontWeight: 600,
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                  }}
                >
                  Cost Calculator
                </Link>
                <Link
                  href="/about"
                  style={{
                    padding: '0.75rem 1.35rem',
                    background: '#ffffff',
                    border: '1px solid #d4d4d8',
                    borderRadius: '8px',
                    color: '#111',
                    fontWeight: 600,
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                  }}
                >
                  About Us
                </Link>
                <TrackedLink
                  href="/contact"
                  eventName="cta_click"
                  eventParams={{ location: 'home_partner_strip', label: 'Contact Engineers' }}
                  style={{
                    padding: '0.75rem 1.35rem',
                    background: '#111',
                    color: '#fff',
                    borderRadius: '8px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                  }}
                >
                  Contact Engineers
                </TrackedLink>
              </div>
            </div>
          </div>

          {/* TECH STACK */}
          <AnimatedMarquee
            title="Built with modern technology. Chosen for the right reasons."
            items={['NEXT.JS', 'REACT', 'TYPESCRIPT', 'NODE', 'POSTGRESQL', 'AWS', 'PRISMA', 'TAILWIND']}
          />
        </section>

        <FAQSection />

        {/* FINAL CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>
              Have something <br /> worth building?
            </h2>
            <MagneticWrapper>
              <TrackedLink
                href="/contact"
                eventName="cta_click"
                eventParams={{ location: 'home_footer_cta', label: 'START A PROJECT' }}
                className={styles.ctaButton}
              >
                START A PROJECT <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </TrackedLink>
            </MagneticWrapper>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
