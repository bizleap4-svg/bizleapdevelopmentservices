import React from 'react';
import {
  SITE_URL,
  LEGAL_NAME,
  ALT_BRAND_NAME,
  WEBSITE_NAME,
  BRAND_NAME,
  CONTACT_PHONE_CLEAN,
  CONTACT_PHONE_ALT_CLEAN,
  CONTACT_EMAIL,
  ADDRESS,
  GEO,
  SOCIAL_LINKS,
  GBP_URL,
  VERIFIED_CONTRIBUTORS,
} from '@/config/site';

export default function GlobalSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: WEBSITE_NAME,
        alternateName: ALT_BRAND_NAME,
        legalName: LEGAL_NAME,
        url: `${SITE_URL}/`,
        brand: {
          '@id': `${SITE_URL}/#brand`,
        },
        knowsAbout: [
          'Custom Website Development',
          'Next.js App Router Engineering',
          'React and TypeScript Web Applications',
          'Custom Software and SaaS Development',
          'E-Commerce Storefront Architecture',
          'React Native and Flutter Mobile App Development',
          'UI/UX Design Systems',
          'Technical SEO and Core Web Vitals Optimization',
        ],
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#logo`,
          url: `${SITE_URL}/logo-dark.png`,
          width: 200,
          height: 60,
        },
        description:
          'BizDevelopment (operating as Bizleap Development) is the website, custom software, mobile application, and e-commerce engineering division headquartered in Nagpur, Maharashtra.',
        parentOrganization: {
          '@type': 'Organization',
          '@id': SOCIAL_LINKS.parentOrgId,
          name: LEGAL_NAME,
          url: SOCIAL_LINKS.marketingPartner,
        },
        employee: [
          {
            '@type': 'Person',
            '@id': VERIFIED_CONTRIBUTORS.praveer.id,
            name: VERIFIED_CONTRIBUTORS.praveer.name,
            url: VERIFIED_CONTRIBUTORS.praveer.url,
            jobTitle: VERIFIED_CONTRIBUTORS.praveer.jobTitle,
            sameAs: VERIFIED_CONTRIBUTORS.praveer.sameAs,
          },
        ],
        sameAs: [
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.linkedin,
          ...(GBP_URL ? [GBP_URL] : []),
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_PHONE_ALT_CLEAN,
            contactType: 'sales and technical support',
            email: CONTACT_EMAIL,
            areaServed: ['IN', 'Nagpur', 'Maharashtra'],
            availableLanguage: ['English', 'Hindi', 'Marathi'],
          },
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_PHONE_CLEAN,
            contactType: 'customer support',
            email: CONTACT_EMAIL,
            areaServed: ['IN', 'Nagpur', 'Maharashtra'],
            availableLanguage: ['English', 'Hindi', 'Marathi'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: WEBSITE_NAME,
        alternateName: ALT_BRAND_NAME,
        inLanguage: 'en-IN',
        description:
          'BizDevelopment is the website, software, and app development arm of Bizleap in Nagpur. Explore custom websites, software engineering, e-commerce stores, mobile apps, and our project portfolio.',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': `${SITE_URL}/#professionalservice`,
        name: `${WEBSITE_NAME} by Bizleap`,
        alternateName: ALT_BRAND_NAME,
        image: `${SITE_URL}/images/bizleap_laptop_mockup.jpg`,
        url: `${SITE_URL}/`,
        telephone: CONTACT_PHONE_ALT_CLEAN,
        email: CONTACT_EMAIL,
        priceRange: '₹₹',
        brand: {
          '@id': `${SITE_URL}/#brand`,
        },
        parentOrganization: {
          '@type': 'Organization',
          '@id': SOCIAL_LINKS.parentOrgId,
          name: LEGAL_NAME,
          url: SOCIAL_LINKS.marketingPartner,
        },
        sameAs: [
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.linkedin,
          ...(GBP_URL ? [GBP_URL] : []),
        ],
        hasMap: `https://www.google.com/maps/search/?api=1&query=${GEO.latitude},${GEO.longitude}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: ADDRESS.streetAddress,
          addressLocality: ADDRESS.addressLocality,
          addressRegion: ADDRESS.addressRegion,
          postalCode: ADDRESS.postalCode,
          addressCountry: ADDRESS.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: GEO.latitude,
          longitude: GEO.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '21:00',
          },
        ],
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Website, Software & App Engineering Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Website Development Company in Nagpur',
                url: `${SITE_URL}/services/website-development-nagpur`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Custom Software Development Company in Nagpur',
                url: `${SITE_URL}/services/software-development-nagpur`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'E-Commerce Website Development in Nagpur',
                url: `${SITE_URL}/services/ecommerce-website-development-nagpur`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Mobile App Development Company in Nagpur',
                url: `${SITE_URL}/services/mobile-app-development-nagpur`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'UI/UX Design Company in Nagpur',
                url: `${SITE_URL}/services/ui-ux-design-nagpur`,
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Next.js Development Company',
                url: `${SITE_URL}/services/nextjs-development`,
              },
            },
          ],
        },
      },
      {
        '@type': 'Brand',
        '@id': `${SITE_URL}/#brand`,
        name: BRAND_NAME,
        alternateName: ALT_BRAND_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo-dark.png`,
        description:
          'Engineering and software development brand operating across Nagpur, Vidarbha, Maharashtra, and India.',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
