'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from '@/data/portfolio';
import { trackEvent } from '@/lib/analytics';
import styles from '@/app/page.module.css';

export default function HomePortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const displayedWork = PORTFOLIO_PROJECTS.filter(
    (p) => p.hasLiveDomain && (activeCategory === 'All' || p.category === activeCategory)
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setIsDropdownOpen(false);
    trackEvent('portfolio_filter', { location: 'home', category });
  };

  return (
    <div className={styles.workGridWrapper}>
      <div className="container">
        {/* Mobile Filter Custom Dropdown */}
        <div className={styles.mobileFilterDropdown}>
          <button
            type="button"
            className={`${styles.filterSelectHeader} ${isDropdownOpen ? styles.filterSelectHeaderOpen : ''}`}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            aria-label={`${activeCategory === 'All' ? 'ALL WORK' : activeCategory} — Filter portfolio builds by category`}
          >
            <span>{activeCategory === 'All' ? 'ALL WORK' : activeCategory}</span>
            <ChevronDown
              className={styles.filterSelectIcon}
              style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none' }}
              aria-hidden="true"
            />
          </button>

          {isDropdownOpen && (
            <div className={styles.filterSelectList} role="menu">
              <button
                type="button"
                role="menuitem"
                className={`${styles.filterSelectOption} ${activeCategory === 'All' ? styles.filterSelectOptionActive : ''}`}
                style={{ border: 'none', textAlign: 'left', width: '100%', background: activeCategory === 'All' ? undefined : 'transparent' }}
                onClick={() => handleCategoryChange('All')}
              >
                ALL WORK
              </button>
              {PORTFOLIO_CATEGORIES.map((cat, idx) => (
                <button
                  type="button"
                  role="menuitem"
                  key={idx}
                  className={`${styles.filterSelectOption} ${activeCategory === cat ? styles.filterSelectOptionActive : ''}`}
                  style={{ border: 'none', textAlign: 'left', width: '100%', background: activeCategory === cat ? undefined : 'transparent' }}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Filter Tabs */}
        <div className={styles.filterTabs} role="tablist" aria-label="Filter projects by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'All'}
            className={`${styles.filterTab} ${activeCategory === 'All' ? styles.activeTab : ''}`}
            onClick={() => handleCategoryChange('All')}
          >
            All Work
          </button>
          {PORTFOLIO_CATEGORIES.map((cat, idx) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              key={idx}
              className={`${styles.filterTab} ${activeCategory === cat ? styles.activeTab : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.workGrid}>
          {displayedWork.length > 0 ? (
            displayedWork.map((work) => (
              <div key={`${activeCategory}-${work.slug}`} className={styles.workCard}>
                <div className={styles.workImage}>
                  <Image src={work.img} alt={work.imgAlt} fill sizes="(max-width: 768px) 100vw, 33vw" />
                  <Link href={`/work/${work.slug}`} className={styles.hoverBadge}>
                    VIEW CASE STUDY <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <div className={styles.workMeta}>
                  <div>
                    <h3 className={styles.workClient}>
                      <Link href={`/work/${work.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {work.name}
                      </Link>
                    </h3>
                    <p className={styles.workDesc}>{work.desc}</p>
                  </div>
                  <div className={styles.workTags}>{work.tags.join(' / ')}</div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '5rem 1rem', gridColumn: '1 / -1', color: 'var(--muted-grey)' }}>
              <p style={{ fontSize: '1.1rem', letterSpacing: '0.02em' }}>Projects in this category coming soon.</p>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <Link
            href="/work"
            className={styles.clayBtnSecondary}
            style={{ display: 'inline-flex', padding: '0.9rem 2.2rem', textDecoration: 'none', color: '#111' }}
          >
            View All Portfolio Builds <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
