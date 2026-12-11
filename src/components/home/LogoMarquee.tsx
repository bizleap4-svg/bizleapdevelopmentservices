'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';

interface MarqueeLogo {
  file: string;
  name: string;
  isVikalp?: boolean;
  needsMultiplyFix?: boolean;
}

const marqueeLogos: MarqueeLogo[] = [
  { file: 'academypath.png', name: 'AcademyPath' },
  { file: 'asian-street.png', name: 'Asian Street' },
  { file: 'barcode.png', name: 'Barcode' },
  { file: 'binous.png', name: 'Binous', needsMultiplyFix: true },
  { file: 'mani.png', name: 'Mani' },
  { file: 'mysa.png', name: 'Mysa' },
  { file: 'suko.png', name: 'Suko' },
  { file: 'vikalp-education.png', name: 'Vikalp Education', isVikalp: true },
  { file: 'wealth-acumen.png', name: 'Wealth Acumen' },
];

export default function LogoMarquee() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    let lastTime = performance.now();

    const scroll = (time: number) => {
      if (!isDragging.current) {
        const deltaTime = time - lastTime;
        const moveAmount = (deltaTime / 1000) * 80;

        el.scrollLeft += moveAmount;

        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      lastTime = time;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const renderLogoTrack = (ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden}
      style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.8 }}
    >
      {marqueeLogos.map((logo, idx) => (
        <div
          key={`${ariaHidden ? 'dup' : 'orig'}-${idx}`}
          style={{
            position: 'relative',
            width: '160px',
            height: '90px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <Image
            src={`/logos/${logo.file}`}
            alt={ariaHidden ? '' : `${logo.name} Client Logo`}
            fill
            sizes="160px"
            draggable={false}
            style={{
              objectFit: 'contain',
              filter: logo.needsMultiplyFix
                ? 'grayscale(100%) brightness(0.55) contrast(10000%)'
                : 'brightness(0)',
              mixBlendMode: logo.needsMultiplyFix ? 'multiply' : 'normal',
              transform: logo.isVikalp
                ? 'scale(1.8)'
                : logo.needsMultiplyFix
                  ? 'scale(1.5)'
                  : 'scale(1)',
            }}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={scrollRef}
      style={{
        display: 'flex',
        overflow: 'hidden',
        cursor: 'grab',
        width: '100%',
        paddingRight: '1rem',
        touchAction: 'pan-y',
      }}
      onMouseDown={(e) => {
        isDragging.current = true;
        startX.current = e.pageX - scrollRef.current!.offsetLeft;
        scrollLeft.current = scrollRef.current!.scrollLeft;
        scrollRef.current!.style.cursor = 'grabbing';
      }}
      onMouseLeave={() => {
        isDragging.current = false;
        if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
      }}
      onMouseUp={() => {
        isDragging.current = false;
        if (scrollRef.current) scrollRef.current.style.cursor = 'grab';
      }}
      onMouseMove={(e) => {
        if (!isDragging.current || !scrollRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX.current) * 1.5;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
      }}
      onTouchStart={(e) => {
        if (!scrollRef.current) return;
        isDragging.current = true;
        startX.current = e.touches[0].pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
      }}
      onTouchEnd={() => {
        isDragging.current = false;
      }}
      onTouchMove={(e) => {
        if (!isDragging.current || !scrollRef.current) return;
        const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX.current) * 1.5;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: 'max-content' }}>
        {renderLogoTrack(false)}
        {renderLogoTrack(true)}
      </div>
    </div>
  );
}
