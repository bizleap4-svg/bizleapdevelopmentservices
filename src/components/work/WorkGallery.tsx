'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from '@/data/portfolio';
import { trackEvent } from '@/lib/analytics';
import styles from '@/app/work/work.module.css';
import pageStyles from '@/app/page.module.css';

export default function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const displayedWork = PORTFOLIO_PROJECTS.filter(
    (p) => p.hasLiveDomain && (activeCategory === 'All' || p.category === activeCategory)
  );

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setIsDropdownOpen(false);
    trackEvent('portfolio_filter', { location: 'work_page', category });
  };

  return (
    <section className={styles.portfolioSection}>
      {/* Sticky Filter Tabs (Desktop) */}
      <div className={`${styles.filterTabs} ${pageStyles.desktopFilterTabs}`} role="tablist" aria-label="Filter case studies by category">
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

      {/* Mobile Filter Custom Dropdown */}
      <div className={pageStyles.mobileFilterDropdown}>
        <button
          type="button"
          className={`${pageStyles.filterSelectHeader} ${isDropdownOpen ? pageStyles.filterSelectHeaderOpen : ''}`}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          aria-expanded={isDropdownOpen}
          aria-label={`${activeCategory === 'All' ? 'ALL WORK' : activeCategory} — Filter work by category`}
        >
          <span>{activeCategory === 'All' ? 'ALL WORK' : activeCategory}</span>
          <ChevronDown
            className={pageStyles.filterSelectIcon}
            style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none' }}
            aria-hidden="true"
          />
        </button>

        {isDropdownOpen && (
          <div className={pageStyles.filterSelectList} role="menu">
            <button
              type="button"
              role="menuitem"
              className={`${pageStyles.filterSelectOption} ${activeCategory === 'All' ? pageStyles.filterSelectOptionActive : ''}`}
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
                className={`${pageStyles.filterSelectOption} ${activeCategory === cat ? pageStyles.filterSelectOptionActive : ''}`}
                style={{ border: 'none', textAlign: 'left', width: '100%', background: activeCategory === cat ? undefined : 'transparent' }}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.workList}>
        {displayedWork.length > 0 ? (
          displayedWork.map((work, idx) => (
            <div
              key={`${activeCategory}-${work.slug}`}
              className={`${styles.workCard} ${idx % 2 === 0 ? styles.row : styles.rowReverse}`}
            >
              <div className={styles.workVisual}>
                <Link href={`/work/${work.slug}`} aria-label={`View ${work.name} case study`}>
                  <Image
                    src={work.img}
                    alt={work.imgAlt}
                    width={1920}
                    height={1080}
                    style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px' }}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    loading={idx === 0 ? 'eager' : undefined}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                  />
                </Link>
              </div>

              <div className={styles.workInfo}>
                <div className={styles.workTags}>
                  {work.tags.map((t, i) => (
                    <span key={i} className={styles.workTag}>{t.trim()}</span>
                  ))}
                </div>
                <h2 className={styles.workTitle}>
                  <Link href={`/work/${work.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                    {work.name}
                  </Link>
                </h2>
                <p className={styles.workDesc}>{work.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                  <Link href={`/work/${work.slug}`} className={styles.viewBtn}>
                    Read Case Study <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  {work.liveUrl && (
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#444', fontSize: '0.95rem', fontWeight: 500 }}
                    >
                      Live Website <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '6rem 1rem', width: '100%', color: 'var(--muted-grey)' }}>
            <p style={{ fontSize: '1.2rem', letterSpacing: '0.02em' }}>Projects in this category coming soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}
