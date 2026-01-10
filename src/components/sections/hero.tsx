'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import {
  Satellite,
  Target,
  Plane,
  ScanLine,
  Activity,
  Anchor,
} from 'lucide-react';

const trustItems = [
  { key: 'gnss', icon: Satellite },
  { key: 'totalStations', icon: Target },
  { key: 'drones', icon: Plane },
  { key: 'lidar', icon: ScanLine },
  { key: 'monitoring', icon: Activity },
  { key: 'marine', icon: Anchor },
];

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="section-container relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            <span className="bg-gradient-to-r from-[#D4754B] via-[#DA8F65] to-[#D4754B] bg-clip-text text-transparent">
              {t('title')}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-[#A39E9A] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/request-quote">{t('cta.quote')}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <Link href="/book-demo">{t('cta.demo')}</Link>
            </Button>
          </div>

          {/* Trust Row - Categories */}
          <div className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.06)]">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-8">
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    className="flex flex-col items-center gap-2 text-muted-foreground hover:text-[#D4754B] transition-colors group"
                  >
                    <div className="p-4 rounded-full bg-[rgba(255,255,255,0.06)] backdrop-blur-sm border border-[rgba(255,255,255,0.08)] group-hover:bg-[rgba(212,117,75,0.1)] group-hover:border-[rgba(212,117,75,0.3)] transition-all duration-200">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="text-xs font-medium">{t(`trust.${item.key}`)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
