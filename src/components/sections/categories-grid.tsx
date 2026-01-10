'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { CategoryCard } from '@/components/shared/category-card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Satellite,
  Target,
  Ruler,
  Plane,
  ScanLine,
  Anchor,
  Activity,
  Monitor,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { key: 'gnss', icon: Satellite, href: '/products?category=gnss-rtk' },
  { key: 'totalStations', icon: Target, href: '/products?category=total-stations' },
  { key: 'levels', icon: Ruler, href: '/products?category=levels' },
  { key: 'drones', icon: Plane, href: '/products?category=drones' },
  { key: 'lidar', icon: ScanLine, href: '/products?category=lidar' },
  { key: 'marine', icon: Anchor, href: '/products?category=marine' },
  { key: 'monitoring', icon: Activity, href: '/products?category=monitoring' },
  { key: 'software', icon: Monitor, href: '/products?category=software' },
];

export function CategoriesGrid() {
  const t = useTranslations('categories');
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

      const items = grid.children;
      gsap.set(items, { opacity: 0, y: 40, scale: 0.95 });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(items, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28">
      <div className="section-container">
        <div ref={headerRef}>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.key}
              title={t(`${category.key}.title`)}
              description={t(`${category.key}.description`)}
              icon={category.icon}
              href={category.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
