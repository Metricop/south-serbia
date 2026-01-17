'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { IndustryCard } from '@/components/shared/industry-card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  MapPin,
  Waves,
  Route,
  Mountain,
  Compass,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  { key: 'construction', icon: Building2, href: '/industries#construction' },
  { key: 'cadastre', icon: MapPin, href: '/industries#cadastre' },
  { key: 'hydro', icon: Waves, href: '/industries#hydro' },
  { key: 'infrastructure', icon: Route, href: '/industries#infrastructure' },
  { key: 'mining', icon: Mountain, href: '/industries#mining' },
  { key: 'geodetic', icon: Compass, href: '/industries#geodetic' },
];

export function Industries() {
  const t = useTranslations('industries');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const grid = gridRef.current;

    if (!header || !grid) return;

    const ctx = gsap.context(() => {
      gsap.set(header, { opacity: 0, y: 30 });

      ScrollTrigger.create({
        trigger: header,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(header, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        },
        once: true,
      });

      const cards = Array.from(grid.children);
      cards.forEach((card, index) => {
        const direction = index % 2 === 0 ? -30 : 30;
        gsap.set(card, { opacity: 0, x: direction, y: 20 });
      });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(cards, { opacity: 1, x: 0, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.5)] to-transparent pointer-events-none" />

      <div className="section-container relative">
        <div ref={headerRef}>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {industries.map((industry) => (
            <IndustryCard
              key={industry.key}
              title={t(`${industry.key}.title`)}
              subtitle={t(`${industry.key}.subtitle`)}
              description={t(`${industry.key}.description`)}
              icon={industry.icon}
              href={industry.href}
              learnMore={t('learnMore')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
