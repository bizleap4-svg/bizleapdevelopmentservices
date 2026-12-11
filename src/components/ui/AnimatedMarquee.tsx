import React from 'react';
import styles from './AnimatedMarquee.module.css';

interface AnimatedMarqueeProps {
  items: string[];
  title?: string;
}

export default function AnimatedMarquee({ items, title }: AnimatedMarqueeProps) {
  const repeatedTrack = [...items, ...items];

  return (
    <div className={styles.marqueeContainer}>
      {title && <p className={styles.title}>{title}</p>}
      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeContent}>
          {repeatedTrack.map((item, index) => (
            <div key={`a-${index}`} className={styles.item}>
              {item}
            </div>
          ))}
          {repeatedTrack.map((item, index) => (
            <div key={`b-${index}`} className={styles.item} aria-hidden="true">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
