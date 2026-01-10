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

const testimonials = [
  {
    quote: 'Excellent equipment and outstanding local support. The SOUTH team in Serbia resolved our technical issues within hours.',
    author: 'Milan P.',
    company: 'GeoTech Solutions',
    role: 'Survey Manager',
  },
  {
    quote: 'We equipped our entire team with SOUTH GNSS receivers. The accuracy and reliability have exceeded our expectations.',
    author: 'Ana S.',
    company: 'BuildRight Construction',
    role: 'Chief Surveyor',
  },
  {
    quote: 'Professional training and fast delivery. SOUTH Serbia is our trusted partner for all surveying equipment needs.',
    author: 'Marko N.',
    company: 'InfraMap d.o.o.',
    role: 'Director',
  },
];

const clientLogos = [
  'GeoTech Solutions',
  'BuildRight',
  'InfraMap',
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

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" style={{ perspective: '1000px' }}>
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index} className="flex flex-col group" hover>
              <Quote className="h-10 w-10 text-[rgba(212,117,75,0.3)] mb-4 group-hover:text-[rgba(212,117,75,0.5)] transition-colors duration-300" />
              <p className="text-sm text-muted-foreground flex-1 mb-6 leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-base font-semibold text-[#D4754B]">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div ref={logosRef} className="border-t border-[rgba(255,255,255,0.06)] pt-12">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8">
            Trusted by leading companies
          </p>
          <Ticker speed={40} pauseOnHover gap={48}>
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="h-12 px-6 flex items-center justify-center text-muted-foreground border border-[rgba(255,255,255,0.06)] rounded-full bg-[rgba(255,255,255,0.03)] hover:border-[rgba(212,117,75,0.2)] hover:text-foreground transition-all duration-200 whitespace-nowrap"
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
