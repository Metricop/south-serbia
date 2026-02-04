'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { CategoryCard } from '@/components/shared/category-card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { key: 'gnss', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/gnss-rtk-prijemnici-ikonica.webp?v=1770025021', href: '/products?category=gnss-rtk' },
  { key: 'totalStations', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/totalne-stanice-ikonica.webp?v=1770025021', href: '/products?category=total-stations' },
  { key: 'levels', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/geodetski-niveliri-ikonica.webp?v=1770025021', href: '/products?category=levels' },
  { key: 'drones', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/dronovi-ikonica.webp?v=1770025021', href: '/products?category=drones' },
  { key: 'marine', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/usv_brodovi-ikonica.webp?v=1770025021', href: '/products?category=marine' },
  { key: 'lidar', image: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/rucni-3d-skeneri-ikonica.webp?v=1770025022', href: '/products?category=lidar' },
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

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((category) => (
            <CategoryCard
              key={category.key}
              title={t(`${category.key}.title`)}
              description={t(`${category.key}.description`)}
              image={category.image}
              href={category.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
