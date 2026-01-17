'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Ticker } from '@/components/animations';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonialKeys = ['testimonial1', 'testimonial2', 'testimonial3'];

const clientLogos = [
  'GeoAxis Consulting',
  'TerraBuild Group',
  'Horizon Mapping',
  'SurveyPro',
  'TerraScan',
  'MapWorks',
  'GeoDynamics',
  'PrecisionGeo',
];

export function Testimonials() {
  const t = useTranslations('testimonials');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const grid = gridRef.current;
    const logos = logosRef.current;

    if (!header || !grid || !logos) return;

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

      const cards = grid.children;
      gsap.set(cards, { opacity: 0, y: 50, rotateX: -10 });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(cards, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
        },
        once: true,
      });

      gsap.set(logos, { opacity: 0 });

      ScrollTrigger.create({
        trigger: logos,
        start: 'top 90%',
        onEnter: () => {
          gsap.to(logos, { opacity: 1, duration: 1, ease: 'power2.out' });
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

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16" style={{ perspective: '1000px' }}>
          {testimonialKeys.map((key) => (
            <GlassCard key={key} className="flex flex-col group" hover>
              <Quote className="h-10 w-10 text-[rgba(217,31,32,0.3)] mb-4 group-hover:text-[rgba(217,31,32,0.5)] transition-colors duration-300" />
              <p className="text-sm text-muted-foreground flex-1 mb-6 leading-relaxed">
                {t(`items.${key}.quote`)}
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[rgba(217,31,32,0.1)] border border-[rgba(217,31,32,0.2)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-semibold text-[#d91f20]">
                    {t(`items.${key}.author`).charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{t(`items.${key}.author`)}</p>
                  <p className="text-xs text-muted-foreground">
                    {t(`items.${key}.role`)}, {t(`items.${key}.company`)}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div ref={logosRef} className="border-t border-[rgba(255,255,255,0.06)] pt-12">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
            {t('trustedBy')}
          </p>
          <Ticker speed={40} pauseOnHover gap={48}>
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="h-12 px-6 flex items-center justify-center text-muted-foreground border border-[rgba(255,255,255,0.06)] rounded-full bg-[rgba(255,255,255,0.03)] hover:border-[rgba(217,31,32,0.2)] hover:text-foreground transition-all duration-200 whitespace-nowrap"
              >
                <Building2 className="h-5 w-5 mr-2" />
                <span className="text-sm font-medium">{logo}</span>
              </div>
            ))}
          </Ticker>
        </div>
      </div>
    </section>
  );
}
