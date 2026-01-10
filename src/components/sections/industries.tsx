'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { IndustryCard } from '@/components/shared/industry-card';
import {
  Building2,
  Route,
  Mountain,
  Waves,
  Power,
  Wheat,
} from 'lucide-react';

const industries = [
  { key: 'construction', icon: Building2, href: '/industries#construction' },
  { key: 'infrastructure', icon: Route, href: '/industries#infrastructure' },
  { key: 'mining', icon: Mountain, href: '/industries#mining' },
  { key: 'hydro', icon: Waves, href: '/industries#hydro' },
  { key: 'utilities', icon: Power, href: '/industries#utilities' },
  { key: 'agriculture', icon: Wheat, href: '/industries#agriculture' },
];

export function Industries() {
  const t = useTranslations('industries');

  return (
    <section className="py-20 lg:py-28 relative">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.5)] to-transparent pointer-events-none" />

      <div className="section-container relative">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <IndustryCard
              key={industry.key}
              title={t(`${industry.key}.title`)}
              description={t(`${industry.key}.description`)}
              icon={industry.icon}
              href={industry.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
