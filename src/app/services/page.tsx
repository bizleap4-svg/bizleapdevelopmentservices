import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import styles from '../page.module.css';
import {
  ArrowRight,
  Code2,
  Smartphone,
  Layout,
  Server,
  Zap,
  Database,
  Cloud,
  BarChart3,
  Fingerprint,
  MousePointerClick,
  ShieldCheck,
  ShoppingCart,
  Layers,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import FAQSection from '@/components/ui/FAQSection';
import AeoQuickAnswer from '@/components/seo/AeoQuickAnswer';
import { SITE_URL, SITE_NAME } from '@/config/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Web, Software, App & E-Commerce Services Nagpur | Bizleap',
  },
  description:
    'Explore website development, custom software & SaaS engineering, mobile app development, e-commerce solutions, Next.js, and UI/UX design in Nagpur.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Web, Software, App & E-Commerce Services Nagpur | Bizleap',
    description:
      'Explore website development, custom software & SaaS engineering, mobile app development, e-commerce solutions, Next.js, and UI/UX design in Nagpur.',
    url: `${SITE_URL}/services`,
    type: 'website',
    siteName: 'BizDevelopment',
    images: [
      {
        url: '/images/full_stack_final.png',
        width: 1200,
        height: 630,
        alt: 'BizDevelopment Web, Software, App & E-Commerce Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web, Software, App & E-Commerce Services Nagpur | Bizleap',
    description:
      'Explore website development, custom software & SaaS engineering, mobile app development, e-commerce solutions, Next.js, and UI/UX design in Nagpur.',
    images: ['/images/full_stack_final.png'],
    creator: '@bizleap',
  },
};

const servicesFaqs = [
  {
    question: 'What web and software development technologies do you use in Nagpur?',
    answer: 'As a custom web and software development company in Nagpur, we build platforms using Next.js, React, TypeScript, Node.js, Express, PostgreSQL (with Prisma or Drizzle ORM), and MongoDB. This delivers clean maintainability, strong technical SEO foundations, and responsive speed.',
  },
  {
    question: 'Do you provide full-stack web and custom software development in Nagpur?',
    answer: 'Yes. We provide end-to-end engineering across Nagpur, Vidarbha, Maharashtra, and pan-India—covering UI/UX design, frontend applications, custom backend APIs, database modeling, admin dashboards, and cloud deployment.',
  },
  {
    question: 'What is the process for developing a custom e-commerce website in Nagpur?',
    answer: 'Our e-commerce process covers catalogue and GST/shipping modeling, UI/UX prototyping in Figma, storefront engineering, Indian and global payment gateway integration (Razorpay, Stripe), inventory management portals, and pre-launch transactional QA.',
  },
  {
    question: 'Do you offer mobile app development services in Nagpur?',
    answer: 'Yes, alongside web and custom software engineering, we develop cross-platform mobile applications for iOS and Android using React Native and Flutter connected to cloud APIs.',
  },
  {
    question: 'Can you redesign or migrate our existing website without losing search rankings?',
    answer: 'Yes. Before migrating legacy WordPress, PHP, or older sites to Next.js, we audit existing URLs and metadata, configure 1:1 301 redirect mappings, and preserve canonical tags and structured data.',
  },
];

const services = [
  {
    title: <>Full-Stack <br /><span className={styles.accentText}>Web Development</span></>,
    desc: 'We build scalable, fast, and custom business websites and corporate web portals using Next.js, React, and TypeScript—replacing slow template builders.',
    mainIcon: Code2,
    serviceUrl: '/services/website-development-nagpur',
    secondaryUrl: '/services/nextjs-development',
    secondaryLabel: 'Next.js Engineering',
    tags: [
      { name: 'Custom Logic', icon: Code2 },
      { name: 'Architecture', icon: Database },
      { name: 'Cloud Deploy', icon: Cloud },
    ],
    img: '/images/full_stack_final.png',
    altText: 'Full-Stack Web Development in Nagpur',
  },
  {
    title: <>Custom <br /><span className={styles.accentText}>Software &amp; SaaS</span></>,
    desc: 'Bespoke backend platforms, B2B SaaS portals, CRM/ERP workflow tools, and REST APIs built with Express, Node.js, Drizzle/Prisma, and PostgreSQL.',
    mainIcon: Layers,
    serviceUrl: '/services/software-development-nagpur',
    secondaryUrl: '/tools/website-cost-calculator',
    secondaryLabel: 'Estimate Cost',
    tags: [
      { name: 'REST APIs', icon: Server },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Automation', icon: Zap },
    ],
    img: '/images/fs_mockup_4k.jpg',
    altText: 'Custom Software and SaaS Development in Nagpur',
  },
  {
    title: <>Enterprise <br /><span className={styles.accentText}>E-Commerce</span></>,
    desc: 'Conversion-focused online storefronts featuring product filtering, wishlist, Razorpay/Stripe checkout, wholesale B2B pricing, and admin dashboards.',
    mainIcon: ShoppingCart,
    serviceUrl: '/services/ecommerce-website-development-nagpur',
    secondaryUrl: '/contact?service=ecommerce-development',
    secondaryLabel: 'Build Your Store',
    tags: [
      { name: 'Scalability', icon: Server },
      { name: 'Security', icon: ShieldCheck },
      { name: 'Checkout', icon: Zap },
    ],
    img: '/images/e3f7114d-6823-4c2b-a29f-0ee669d486cc.png',
    altText: 'Enterprise E-Commerce Development in Nagpur',
  },
  {
    title: <>Mobile <br /><span className={styles.accentText}>App Development</span></>,
    desc: 'Cross-platform mobile apps for iOS and Android built around real user journeys with React Native and Flutter, offline sync, and push notifications.',
    mainIcon: Smartphone,
    serviceUrl: '/services/mobile-app-development-nagpur',
    secondaryUrl: '/contact?service=mobile-app-development',
    secondaryLabel: 'Discuss Your App',
    tags: [
      { name: 'Native Feel', icon: Smartphone },
      { name: 'High Speed', icon: Zap },
      { name: 'Analytics', icon: BarChart3 },
    ],
    img: '/images/app_mockup_4k.jpg',
    altText: 'Mobile App Development in Nagpur',
  },
  {
    title: <>High-End <br /><span className={styles.accentText}>UI/UX Design</span></>,
    desc: 'User research, wireframing, Figma design systems, and clickable prototypes built for developer handoff and clear user journeys.',
    mainIcon: Layout,
    serviceUrl: '/services/ui-ux-design-nagpur',
    secondaryUrl: '/contact?service=ui-ux-design',
    secondaryLabel: 'Book UI/UX Sprint',
    tags: [
      { name: 'Wireframing', icon: Layout },
      { name: 'Design Systems', icon: Fingerprint },
      { name: 'Prototyping', icon: MousePointerClick },
    ],
    img: '/images/b582ee14-957f-4386-bc01-00494302c534.png',
    altText: 'High-End UI/UX Design Services',
  },
  {
    title: <>Next.js <br /><span className={styles.accentText}>Engineering</span></>,
    desc: 'Next.js App Router development featuring React Server Components, static generation, sub-second TTFB, and WordPress-to-Next.js SEO migrations.',
    mainIcon: Server,
    serviceUrl: '/services/nextjs-development',
    secondaryUrl: '/contact?service=nextjs-engineering',
    secondaryLabel: 'Start Next.js Build',
    tags: [
      { name: 'App Router', icon: Server },
      { name: 'SSR & RSC', icon: Zap },
      { name: 'Edge CDN', icon: Cloud },
    ],
    img: '/images/fs_mockup_4k.jpg',
    altText: 'Enterprise Next.js Development in Nagpur',
  },
];

export default function ServicesPage() {
  const areaServed = [
    { '@type': 'City', name: 'Nagpur' },
    { '@type': 'AdministrativeArea', name: 'Vidarbha' },
    { '@type': 'State', name: 'Maharashtra' },
    { '@type': 'Country', name: 'India' },
  ];
  const provider = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  };

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#web-development`,
        name: 'Full-Stack Web Development',
        url: `${SITE_URL}/services/website-development-nagpur`,
        provider,
        description: 'Custom business websites and web portals engineered with Next.js, React, and Node.js.',
        areaServed,
        serviceType: 'Web Development',
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#software-development`,
        name: 'Custom Software & SaaS Development',
        url: `${SITE_URL}/services/software-development-nagpur`,
        provider,
        description: 'Custom software systems, SaaS platforms, CRM workflow tools, and PostgreSQL/Express APIs.',
        areaServed,
        serviceType: 'Software Development',
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#ecommerce-development`,
        name: 'Enterprise E-Commerce Development',
        url: `${SITE_URL}/services/ecommerce-website-development-nagpur`,
        provider,
        description: 'Custom and Shopify e-commerce platforms with payment integrations and inventory systems.',
        areaServed,
        serviceType: 'E-Commerce Development',
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#mobile-app-development`,
        name: 'Mobile App Development',
        url: `${SITE_URL}/services/mobile-app-development-nagpur`,
        provider,
        description: 'Cross-platform mobile apps for iOS and Android with React Native, Flutter, and cloud APIs.',
        areaServed,
        serviceType: 'App Development',
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#uiux-design`,
        name: 'UI/UX Design & Prototyping',
        url: `${SITE_URL}/services/ui-ux-design-nagpur`,
        provider,
        description: 'UI/UX design, wireframing, Figma prototyping, and component design systems.',
        areaServed,
        serviceType: 'UI/UX Design',
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/services#nextjs-development`,
        name: 'Next.js Engineering',
        url: `${SITE_URL}/services/nextjs-development`,
        provider,
        description: 'App Router architecture, React Server Components, and SEO-preserving Next.js migrations.',
        areaServed,
        serviceType: 'Next.js Development',
      },
    ],
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <main className={styles.main}>
        <section className={`${styles.heroSplit} ${styles.servicesHero}`} style={{ minHeight: '100vh', backgroundColor: '#f5f2f1' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <Image
              src="/images/94c6354f-1211-49bc-8953-58898d5f2dbb.png"
              alt="Bizleap Development Services Hero Background"
              fill
              className={styles.servicesHeroImage}
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className={styles.heroSplitGrid} style={{ minHeight: '100vh', alignItems: 'center' }}>
            <div className={styles.heroSplitLeft} style={{ padding: '0 5vw', justifyContent: 'center', height: '100%', paddingTop: '8rem' }}>
              <Breadcrumbs items={[{ name: 'Services', url: '/services' }]} />
              <h1 className={`${styles.heroSplitTitle} ${styles.servicesHeroTitle}`}>
                <span>Our</span> <span className={styles.accent}>Expertise.</span>
              </h1>
              <p className={`${styles.heroSplitSubline} ${styles.servicesHeroSubline}`} style={{ maxWidth: '450px', fontSize: '1.15rem', marginLeft: '0.25rem' }}>
                We engineer custom websites, bespoke software platforms, mobile applications, and scalable e-commerce storefronts across Nagpur, Vidarbha, and India.
              </p>
            </div>
            <div className={styles.hiddenMobile}></div>
          </div>
        </section>

        {/* Premium Bento Grid Layout */}
        <section className={styles.bentoGridSection}>
          <div className="container" style={{ marginBottom: '2.5rem' }}>
            <AeoQuickAnswer
              question="What Engineering Services Does Bizleap Development Provide?"
              answer="Bizleap Development designs and engineers six core software deliverables from its Nagpur office and remotely across India: custom business websites, B2B/SaaS custom software and REST APIs, custom e-commerce storefronts, React Native/Flutter mobile apps, Figma UI/UX design systems, and Next.js SEO migrations."
              table={{
                caption: 'Core engineering services, verified technologies, and ideal business stage',
                headers: ['Service Line', 'Primary Stack', 'Best Fit Stage'],
                rows: [
                  ['Website Development', 'Next.js, React, TypeScript, CSS Modules', 'SMEs, corporate brands, educational institutes'],
                  ['Custom Software & SaaS', 'Node.js, Express, PostgreSQL, Prisma / Drizzle', 'Wholesalers, B2B operations, SaaS MVPs'],
                  ['E-Commerce Storefronts', 'Next.js, React, Razorpay / Stripe, Cloudinary', 'D2C apparel, pharmacy & wholesale commerce'],
                  ['Mobile App Development', 'React Native, Flutter, REST / Cloud APIs', 'Startups, field operations, consumer apps'],
                  ['UI/UX Design Sprints', 'Figma wireframes, design tokens, prototypes', 'Pre-build product scoping & redesigns'],
                  ['Next.js Engineering', 'Next.js App Router, SSG/SSR, 301/308 redirects', 'Core Web Vitals & WordPress/PHP migrations'],
                ],
              }}
            />
          </div>
          <div className={styles.bentoGrid}>
            {services.map((s, idx) => (
              <div key={idx} className={styles.bentoCard}>
                <div className={styles.bentoContent}>
                  <div className={styles.bentoHeader}>
                    <div className={styles.bentoTitleIcon}>
                      <s.mainIcon size={26} strokeWidth={2.5} aria-hidden="true" />
                    </div>
                    <h2 className={styles.bentoTitle}>{s.title}</h2>
                  </div>

                  <p className={styles.bentoDesc}>{s.desc}</p>

                  <div className={styles.bentoTags}>
                    {s.tags.map((Tag, i) => (
                      <span key={i} className={styles.bentoTag}>
                        <Tag.icon size={14} aria-hidden="true" /> {Tag.name}
                      </span>
                    ))}
                  </div>

                  <div className={styles.bentoActions}>
                    <Link href={s.serviceUrl} className={styles.bentoBtnPrimary}>
                      Explore Service <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    {s.secondaryUrl && (
                      <Link href={s.secondaryUrl} className={styles.bentoBtnSecondary}>
                        {s.secondaryLabel} <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className={styles.bentoVisual}>
                  <Image
                    src={s.img}
                    alt={s.altText}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            ))}
          </div>

          <div
            className="container"
            style={{
              marginTop: '3.5rem',
              padding: '2rem',
              background: '#fafafa',
              borderRadius: '16px',
              border: '1px solid #eaeaea',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.35rem', fontWeight: 700, color: '#111' }}>
                Planning a Build or Evaluating Vertical Solutions?
              </h2>
              <p style={{ margin: 0, color: '#555', fontSize: '0.95rem' }}>
                Use our interactive scope estimator to preview timeline and budget factors, or browse our industry solutions.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link href="/tools/website-cost-calculator" className={styles.bentoBtnPrimary}>
                Open Cost Calculator <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/industries" className={styles.bentoBtnSecondary}>
                Industries Served
              </Link>
            </div>
          </div>
        </section>

        <FAQSection
          faqs={servicesFaqs}
          title={<>Service <span style={{ color: 'var(--accent-text, #8A6500)' }}>FAQs</span></>}
          subtitle="Common questions about our web, software, and app development services in Nagpur."
        />
      </main>
      <Footer />
    </>
  );
}
