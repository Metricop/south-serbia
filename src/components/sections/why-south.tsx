'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import {
  Headphones,
  GraduationCap,
  Truck,
  Shield,
  Users,
  Handshake,
} from 'lucide-react';

const items = [
  { key: 'localSupport', icon: Headphones },
  { key: 'training', icon: GraduationCap },
  { key: 'fastDelivery', icon: Truck },
  { key: 'warranty', icon: Shield },
  { key: 'expertise', icon: Users },
  { key: 'partnership', icon: Handshake },
];

export function WhySouth() {
  const t = useTranslations('whySouth');

  return (
    <section className="py-20 lg:py-28 relative">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.5)] to-transparent pointer-events-none" />

      <div className="section-container relative">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.key} className="text-center">
                <div className="inline-flex p-5 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] text-[#D4754B] mb-4">
                  <Icon className="h-10 w-10" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {t(`items.${item.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`items.${item.key}.description`)}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
