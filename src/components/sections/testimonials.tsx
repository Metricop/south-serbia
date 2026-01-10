'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { Building2, Quote } from 'lucide-react';

// Placeholder testimonials - in production would come from CMS/data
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

// Placeholder logos - in production would be actual client logos
const clientLogos = [
  'Client 1',
  'Client 2',
  'Client 3',
  'Client 4',
  'Client 5',
  'Client 6',
];

export function Testimonials() {
  const t = useTranslations('testimonials');

  return (
    <section className="py-20 lg:py-28 relative">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(30,28,29,0.5)] to-transparent pointer-events-none" />

      <div className="section-container relative">
        <SectionHeader title={t('title')} subtitle={t('subtitle')} />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index} className="flex flex-col">
              <Quote className="h-10 w-10 text-[rgba(212,117,75,0.3)] mb-4" />
              <p className="text-sm text-muted-foreground flex-1 mb-6">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[rgba(212,117,75,0.1)] border border-[rgba(212,117,75,0.2)] flex items-center justify-center">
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

        {/* Client Logos */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-12">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {clientLogos.map((logo, index) => (
              <div
                key={index}
                className="h-12 px-6 flex items-center justify-center text-muted-foreground border border-[rgba(255,255,255,0.06)] rounded-full bg-[rgba(255,255,255,0.03)] hover:border-[rgba(212,117,75,0.2)] hover:text-foreground transition-all duration-200"
              >
                <Building2 className="h-6 w-6 mr-2" />
                <span className="text-sm">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
