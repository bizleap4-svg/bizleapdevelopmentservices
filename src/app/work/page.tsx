import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import styles from './work.module.css';
import pageStyles from '../page.module.css';
import Image from 'next/image';
import FAQSection from '@/components/ui/FAQSection';
import WorkGallery from '@/components/work/WorkGallery';
import { SITE_URL, SITE_NAME } from '@/config/site';

export const metadata: Metadata = {
  title: {
    absolute: "Our Work: Websites & Web Apps We've Built | Bizleap Development",
  },
  description:
    'Explore our portfolio of custom websites, mobile applications, and high-converting e-commerce platforms engineered in Nagpur by Bizleap Development.',
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: "Our Work: Websites & Web Apps We've Built | Bizleap Development",
    description:
      'Explore our portfolio of custom websites, mobile applications, and high-converting e-commerce platforms engineered in Nagpur by Bizleap Development.',
    url: `${SITE_URL}/work`,
    type: 'website',
    siteName: 'BizDevelopment',
    images: [
      {
        url: '/images/bizleap_laptop_mockup.jpg',
        width: 1200,
        height: 630,
        alt: 'BizDevelopment Portfolio & Case Studies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Our Work: Websites & Web Apps We've Built | Bizleap Development",
    description:
      'Explore our portfolio of custom websites, mobile applications, and high-converting e-commerce platforms engineered in Nagpur by Bizleap Development.',
    images: ['/images/bizleap_laptop_mockup.jpg'],
    creator: '@bizleap',
  },
};

const workFaqs = [
  {
    question: 'What types of projects does Bizleap Development build?',
    answer: 'Our portfolio features a range of builds including corporate websites, custom e-commerce storefronts, B2B wholesale portals, educational platforms, and web/mobile applications engineered with Next.js, React, and Node.js.',
  },
  {
    question: 'Do you only build websites for clients in Nagpur?',
    answer: 'No. While we are headquartered in Nagpur, Maharashtra, our portfolio includes builds for brands across Vidarbha, Pune, Mumbai, pan-India, and international markets.',
  },
  {
    question: 'Can you show examples of your e-commerce development?',
    answer: 'Yes. We have built custom e-commerce storefronts for fashion, corporate apparel, wholesale pharmacy, fine jewellery, and food brands integrating Razorpay checkout, Prisma/Drizzle PostgreSQL backends, and inventory workflows.',
  },
  {
    question: 'How do you approach technical quality on client web projects?',
    answer: 'We focus on clean TypeScript codebases, mobile responsiveness, server-rendered SEO foundations, payment/API security middleware, and verified functional deliverables tailored to the client scope.',
  },
];

export default function WorkPage() {
  const workJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/work/#portfolio`,
        name: 'Bizleap Work Portfolio & Case Studies',
        url: `${SITE_URL}/work`,
        description:
          'Curated portfolio of modern digital platforms, e-commerce storefronts, and custom software engineered by Bizleap Development.',
        creator: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
        },
      },
    ],
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      <main className={styles.main}>
        <section className={pageStyles.heroSplit} style={{ minHeight: '80vh', backgroundColor: '#f4f4f4' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <Image
              src="/images/266786c3-2fa0-47ec-9795-4d733d8a3982.png"
              alt="Bizleap Development Work Hero Background"
              fill
              className={styles.workHeroImage}
              priority
            />
          </div>
          <div className={pageStyles.heroSplitGrid} style={{ minHeight: '80vh', alignItems: 'center' }}>
            <div className={pageStyles.heroSplitLeft} style={{ padding: '0 5vw', justifyContent: 'center', height: '100%', paddingTop: '8rem', background: 'transparent' }}>
              <Breadcrumbs items={[{ name: 'Our Work', url: '/work' }]} />
              <h1 className={pageStyles.heroSplitTitle} style={{ fontSize: 'clamp(3.5rem, 7vw, 5.5rem)', marginBottom: '1.5rem', lineHeight: '1' }}>
                Selected <br /><span className={pageStyles.accent}>Builds.</span>
              </h1>
              <p className={pageStyles.heroSplitSubline} style={{ maxWidth: '450px', fontSize: '1.15rem', marginLeft: '0.25rem' }}>
                A curation of our recent website, software, app, and e-commerce engineering. Built to ship, engineered to scale.
              </p>
            </div>
            <div></div>
          </div>
        </section>

        <WorkGallery />

        <FAQSection
          faqs={workFaqs}
          title={<>Portfolio <span style={{ color: 'var(--accent-text, #8A6500)' }}>FAQs</span></>}
          subtitle="Common questions about our past web, app, software, and e-commerce projects."
        />
      </main>
      <Footer />
    </>
  );
}
