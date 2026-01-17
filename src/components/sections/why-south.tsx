'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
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
  const floatingDeviceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const grid = gridRef.current;
    const floatingDevice = floatingDeviceRef.current;

    if (!section || !header || !grid || !floatingDevice) return;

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

      // Floating device animation
      gsap.set(floatingDevice, { opacity: 0, x: 100, rotate: 10 });

      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          gsap.to(floatingDevice, {
            opacity: 1,
            x: 0,
            rotate: -5,
            duration: 1.2,
            ease: 'power3.out',
          });
        },
        once: true,
      });

      // Parallax float effect
      gsap.to(floatingDevice, {
        y: -30,
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Continuous gentle rotation
      gsap.to(floatingDevice, {
        rotate: 5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.5)] to-transparent pointer-events-none" />

      {/* Floating device decoration */}
      <div
        ref={floatingDeviceRef}
        className="absolute right-[-5%] top-1/4 w-48 h-64 lg:w-64 lg:h-80 hidden lg:block pointer-events-none z-0"
        style={{ perspective: '1000px' }}
      >
        <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[rgba(255,255,255,0.1)] shadow-2xl shadow-black/40 transform-gpu">
          <Image
            src="https://placehold.co/300x400/1E1C1D/d91f20?text=GNSS+Receiver"
            alt="SOUTH GNSS Receiver"
            fill
            className="object-cover"
            sizes="300px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,15,18,0.8)] via-transparent to-transparent" />
        </div>
        {/* Glow effect */}
        <div className="absolute -inset-8 bg-[#d91f20]/15 rounded-full blur-3xl -z-10" />
      </div>

      <div className="section-container relative z-10">
        <div ref={headerRef}>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.key} className="text-center group" hover>
                <div className="inline-flex p-5 rounded-full bg-white border border-[rgba(255,255,255,0.3)] text-[#d91f20] mb-4 group-hover:scale-110 group-hover:bg-[rgba(255,255,255,0.9)] transition-all duration-300 shadow-lg shadow-black/10">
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
