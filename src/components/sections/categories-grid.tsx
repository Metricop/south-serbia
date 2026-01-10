'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { CategoryCard } from '@/components/shared/category-card';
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

  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
