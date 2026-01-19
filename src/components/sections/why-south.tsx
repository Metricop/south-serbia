'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Headphones,
  CreditCard,
  Truck,
  ShieldCheck,
  Award,
  Handshake,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { key: 'localSupport', icon: Headphones },
  { key: 'flexiblePayment', icon: CreditCard },
  { key: 'fastDelivery', icon: Truck },
  { key: 'warranty', icon: ShieldCheck },
  { key: 'expertise', icon: Award },
  { key: 'partnership', icon: Handshake },
];

export function WhySouth() {
  const t = useTranslations('whySouth');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;

    if (!section || !header || !grid) return;

    const ctx = gsap.context(() => {
      gsap.set(header, { opacity: 0, y: 40 });

      ScrollTrigger.create({
        trigger: header,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(header, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
        },
        once: true,
      });

      const cards = grid.children;
      gsap.set(cards, { opacity: 0, y: 50, scale: 0.9 });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' });
        },
        once: true,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/50 to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <div ref={headerRef}>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.key} className="text-center group" hover>
                <div className="inline-flex p-5 rounded-full bg-white dark:bg-white/10 border border-border text-primary mb-4 group-hover:scale-110 group-hover:bg-primary/5 dark:group-hover:bg-white/20 transition-all duration-300 shadow-lg shadow-black/5 dark:shadow-black/20">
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
