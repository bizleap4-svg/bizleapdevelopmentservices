'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Menu, X, Phone } from 'lucide-react';
import { CONTACT_PHONE, CONTACT_PHONE_CLEAN } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar} aria-label="Primary navigation">
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center' }} aria-label="BizDevelopment by Bizleap Home">
            <Image src="/logo-dark.png" alt="BizDevelopment by Bizleap Logo" width={150} height={40} style={{ objectFit: 'contain' }} loading="eager" />
          </Link>
        </div>
        
        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className={styles.ctaGroup}>
          <a
            href={`tel:${CONTACT_PHONE_CLEAN}`}
            className={styles.secondaryButton}
            aria-label={`Let's Talk — Call Bizleap Development at ${CONTACT_PHONE}`}
            onClick={() => trackEvent('phone_click', { location: 'navbar_desktop', phone_number: CONTACT_PHONE_CLEAN })}
          >
            <Phone size={14} aria-hidden="true" /> Let&apos;s Talk
          </a>
          <Link
            href="/contact"
            className={styles.primaryButton}
            onClick={() => trackEvent('cta_click', { location: 'navbar_desktop', label: 'Start a Project' })}
          >
            Start a Project <ArrowRight size={16} aria-hidden="true" />
          </Link>
          
          <button 
            type="button"
            className={styles.hamburgerBtn} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} color="#111" /> : <Menu size={24} color="#111" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
          <Link href="/work" onClick={() => setMobileMenuOpen(false)}>Work</Link>
          <Link href="/industries" onClick={() => setMobileMenuOpen(false)}>Industries</Link>
          <Link href="/tools/website-cost-calculator" onClick={() => setMobileMenuOpen(false)}>Cost Calculator</Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          
          <div className={styles.mobileCtaGroup}>
            <Link
              href="/contact"
              className={styles.mobilePrimaryButton}
              onClick={() => {
                trackEvent('cta_click', { location: 'navbar_mobile', label: 'Start a Project' });
                setMobileMenuOpen(false);
              }}
            >
              Start a Project <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={`tel:${CONTACT_PHONE_CLEAN}`}
              className={styles.mobileSecondaryButton}
              aria-label={`Call ${CONTACT_PHONE}`}
              onClick={() => trackEvent('phone_click', { location: 'navbar_mobile', phone_number: CONTACT_PHONE_CLEAN })}
            >
              <Phone size={16} aria-hidden="true" /> Let&apos;s Talk ({CONTACT_PHONE})
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
