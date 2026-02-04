'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Ticker } from '@/components/animations';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const testimonialKeys = ['testimonial1', 'testimonial2', 'testimonial3'];

const clientLogos = [
  { name: 'Bowman Consulting Group', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/bowman.webp?v=1770031547' },
  { name: 'Gecko Robotics', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/gecko.webp?v=1770031547' },
  { name: 'Geelink Bosch', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/geelin-bosch.webp?v=1770031548' },
  { name: 'Inline Group Inc.', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/inline-group.webp?v=1770031547' },
  { name: 'Mirico', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/mirico.webp?v=1770031547' },
  { name: 'NASA', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/nasa.webp?v=1770031548' },
  { name: 'Polivka International', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/polivka.webp?v=1770031547' },
  { name: 'Specto Technology', logo: 'https://cdn.shopify.com/s/files/1/0606/0477/6628/files/specto-technology.webp?v=1770031548' },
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
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/50 to-transparent pointer-events-none" />

      <div className="section-container relative">
        <div ref={headerRef}>
          <SectionHeader title={t('title')} subtitle={t('subtitle')} />
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16" style={{ perspective: '1000px' }}>
          {testimonialKeys.map((key) => (
            <GlassCard key={key} className="flex flex-col group" hover>
              <Quote className="h-10 w-10 text-primary/30 mb-4 group-hover:text-primary/50 transition-colors duration-300" />
              <p className="text-sm text-muted-foreground flex-1 mb-6 leading-relaxed">
                {t(`items.${key}.quote`)}
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-semibold text-primary">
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

        <div ref={logosRef} className="border-t border-border pt-12">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
            {t('trustedBy')}
          </p>
          <Ticker speed={40} pauseOnHover gap={48}>
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="h-16 px-6 flex items-center justify-center gap-3 text-muted-foreground border border-border rounded-full bg-secondary/50 hover:border-primary/20 hover:text-foreground transition-all duration-200 whitespace-nowrap"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <span className="text-sm font-medium">{client.name}</span>
              </div>
            ))}
          </Ticker>
        </div>
      </div>
    </section>
  );
}
